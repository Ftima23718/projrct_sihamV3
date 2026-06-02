package com.gfdelights.service;

import com.gfdelights.dto.user.AddressDto;
import com.gfdelights.dto.user.UserProfileDto;
import com.gfdelights.entity.Address;
import com.gfdelights.entity.User;
import com.gfdelights.repository.AddressRepository;
import com.gfdelights.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserService {
    
    private final UserRepository userRepository;
    private final AddressRepository addressRepository;
    
    public UserProfileDto getUserProfile(Long userId) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        return convertToProfileDto(user);
    }
    
    @Transactional
    public AddressDto addAddress(Long userId, AddressDto addressDto) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        
        Address address = new Address();
        address.setUser(user);
        address.setLabel(addressDto.getLabel());
        address.setStreet(addressDto.getStreet());
        address.setCity(addressDto.getCity());
        address.setZipCode(addressDto.getZipCode());
        address.setCountry(addressDto.getCountry());
        address.setIsDefault(addressDto.getIsDefault());
        
        if (Boolean.TRUE.equals(addressDto.getIsDefault())) {
            addressRepository.resetDefaultAddressForUser(user);
        }
        
        Address savedAddress = addressRepository.save(address);
        return convertToAddressDto(savedAddress);
    }
    
    public List<AddressDto> getUserAddresses(Long userId) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        return addressRepository.findByUser(user).stream()
            .map(this::convertToAddressDto)
            .collect(Collectors.toList());
    }
    
    @Transactional
    public void deleteAddress(Long addressId) {
        addressRepository.deleteById(addressId);
    }
    
    private UserProfileDto convertToProfileDto(User user) {
        UserProfileDto dto = new UserProfileDto();
        dto.setId(user.getId());
        dto.setName(user.getName());
        dto.setEmail(user.getEmail());
        dto.setRole(user.getRole());
        dto.setAddresses(user.getAddresses().stream()
            .map(this::convertToAddressDto)
            .collect(Collectors.toList()));
        return dto;
    }
    
    private AddressDto convertToAddressDto(Address address) {
        AddressDto dto = new AddressDto();
        dto.setId(address.getId());
        dto.setLabel(address.getLabel());
        dto.setStreet(address.getStreet());
        dto.setCity(address.getCity());
        dto.setZipCode(address.getZipCode());
        dto.setCountry(address.getCountry());
        dto.setIsDefault(address.getIsDefault());
        return dto;
    }
}