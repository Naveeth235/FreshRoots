package com.nav.FreshRoots.service;

import com.nav.FreshRoots.dto.OrderRequestDTO;
import com.nav.FreshRoots.model.*;
import com.nav.FreshRoots.repository.CartRepository;
import com.nav.FreshRoots.repository.OrderRepository;
import com.nav.FreshRoots.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.*;

@Service
public class CartService {

    @Autowired private CartRepository cartRepository;
    @Autowired private ProductRepository productRepository;
    @Autowired private OrderRepository orderRepository;
    @Autowired private EmailService emailService;

    // Get or create cart for a specific user
    public Cart getCartByUserEmail(String userEmail) {
        return cartRepository.findByUserEmail(userEmail)
                .orElseGet(() -> {
                    Cart newCart = new Cart();
                    newCart.setUserEmail(userEmail);
                    return cartRepository.save(newCart);
                });
    }

    // Add item to user’s cart
    public Cart addItemToCart(String userEmail, Map<String, Object> payload) {
        Cart cart = getCartByUserEmail(userEmail);

        String productId = payload.get("productId").toString();
        int quantity = Integer.parseInt(payload.get("quantity").toString());

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Product not found"));

        if (product.getStock_quantity() < quantity) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Not enough stock available");
        }

        cart.addItem(new CartItem(product, quantity));
        return cartRepository.save(cart);
    }

    // Update quantity of a product in cart
    public Cart updateCartItemQuantity(String userEmail, String productId, int quantity) {
        Cart cart = getCartByUserEmail(userEmail);
        cart.updateItemQuantity(productId, quantity);
        return cartRepository.save(cart);
    }

    // Remove an item from cart
    public Cart removeItemFromCart(String userEmail, String productId) {
        Cart cart = getCartByUserEmail(userEmail);
        cart.removeItem(productId);
        return cartRepository.save(cart);
    }

    // Clear entire cart
    public Cart clearCart(String userEmail) {
        Cart cart = getCartByUserEmail(userEmail);
        cart.clear();
        return cartRepository.save(cart);
    }

    // Checkout and create separate orders per seller
    public List<Order> checkout(String userEmail, OrderRequestDTO orderRequest) {
        Cart cart = getCartByUserEmail(userEmail);

        if (cart.getItems().isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Cart is empty");
        }

        // Group items by seller
        Map<String, List<CartItem>> itemsBySeller = new HashMap<>();
        for (CartItem item : cart.getItems()) {
            String sellerEmail = item.getProduct().getSellerEmail(); // Assume Product has sellerEmail
            itemsBySeller.computeIfAbsent(sellerEmail, k -> new ArrayList<>()).add(item);
        }

        List<Order> createdOrders = new ArrayList<>();

        for (Map.Entry<String, List<CartItem>> entry : itemsBySeller.entrySet()) {
            String sellerEmail = entry.getKey();
            List<CartItem> sellerItems = entry.getValue();

            Order order = new Order();
            order.setSellerEmail(sellerEmail);
            order.setFullName(orderRequest.getFullName());
            order.setAddress(orderRequest.getAddress());
            order.setPhone(orderRequest.getPhone());
            order.setEmail(orderRequest.getEmail());
            order.setDeliveryMethod(orderRequest.getDeliveryMethod());
            order.setPaymentMethod(orderRequest.getPaymentMethod());

            List<OrderItem> orderItems = new ArrayList<>();
            double total = 0.0;

            for (CartItem cartItem : sellerItems) {
                Product product = cartItem.getProduct();

                if (product.getStock_quantity() < cartItem.getQuantity()) {
                    throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                            "Not enough stock for product: " + product.getName());
                }

                product.setStock_quantity(product.getStock_quantity() - cartItem.getQuantity());
                productRepository.save(product);

                OrderItem orderItem = new OrderItem();
                orderItem.setProduct(product);
                orderItem.setQuantity(cartItem.getQuantity());
                orderItem.setSubtotal(cartItem.getSubtotal());

                total += orderItem.getSubtotal();
                orderItems.add(orderItem);
            }

            order.setTotalPrice(total);
            order.setItems(orderItems);
            Order savedOrder = orderRepository.save(order);
            createdOrders.add(savedOrder);

            // Send email to buyer
            String emailContent = buildOrderConfirmationEmail(savedOrder);
            emailService.sendOrderConfirmationEmail(orderRequest.getEmail(), emailContent);
        }

        cart.clear();
        cartRepository.save(cart);

        return createdOrders;
    }

    // Build order confirmation email
    private String buildOrderConfirmationEmail(Order order) {
        StringBuilder content = new StringBuilder("Order Summary:\n");
        for (OrderItem item : order.getItems()) {
            content.append(item.getProduct().getName()).append(" x ")
                    .append(item.getQuantity()).append(" = Rs. ")
                    .append(item.getSubtotal()).append("\n");
        }
        content.append("\nTotal: Rs. ").append(order.getTotalPrice());
        content.append("\n\nDelivery Address: ").append(order.getAddress());
        content.append("\n\nWe'll contact you at ").append(order.getPhone()).append(" for delivery.");
        return content.toString();
    }
}
