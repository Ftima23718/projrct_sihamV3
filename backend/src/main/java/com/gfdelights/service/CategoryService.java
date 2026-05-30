package com.gfdelights.service;

import com.gfdelights.entity.Category;
import com.gfdelights.exception.ResourceNotFoundException;
import com.gfdelights.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public List<Category> getAll() {
        return categoryRepository.findAll();
    }

    public Category getById(Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + id));
    }

    @Transactional
    public Category create(String name, String description) {
        if (categoryRepository.existsByName(name)) {
            throw new IllegalArgumentException("Category already exists: " + name);
        }
        return categoryRepository.save(Category.builder().name(name).description(description).build());
    }

    @Transactional
    public Category update(Long id, String name, String description) {
        Category cat = getById(id);
        cat.setName(name);
        cat.setDescription(description);
        return categoryRepository.save(cat);
    }

    @Transactional
    public void delete(Long id) {
        Category cat = getById(id);
        categoryRepository.delete(cat);
    }
}
