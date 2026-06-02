package com.gfdelights.controller;

import com.gfdelights.dto.user.AddressDto;
import com.gfdelights.dto.user.UserProfileDto;
import com.gfdelights.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class UserController {

    private final UserService userService;

    @GetMapping("/me")
    public ResponseEntity<UserProfileDto> getCurrentUser(Authentication authentication) {
        Long userId = getUserIdFromAuthentication(authentication);
        return ResponseEntity.ok(userService.getUserProfile(userId));
    }

    @GetMapping("/me/addresses")
    public ResponseEntity<List<AddressDto>> getUserAddresses(Authentication authentication) {
        Long userId = getUserIdFromAuthentication(authentication);
        return ResponseEntity.ok(userService.getUserAddresses(userId));
    }

    @PostMapping("/me/addresses")
    public ResponseEntity<AddressDto> addAddress(
            Authentication authentication,
            @RequestBody AddressDto addressDto) {
        Long userId = getUserIdFromAuthentication(authentication);
        return ResponseEntity.ok(userService.addAddress(userId, addressDto));
    }

    @DeleteMapping("/me/addresses/{addressId}")
    public ResponseEntity<Void> deleteAddress(@PathVariable Long addressId) {
        userService.deleteAddress(addressId);
        return ResponseEntity.noContent().build();
    }

    private Long getUserIdFromAuthentication(Authentication authentication) {
        // This will be implemented when we set up UserDetails
        return 1L;
    }
}