package com.vit.controller;

import com.vit.model.StudentResult;
import com.vit.repository.StudentResultRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/results")
@CrossOrigin(origins = "http://localhost:3000")
public class ResultController {
    
    @Autowired
    private StudentResultRepository repository;
    
    @GetMapping
    public List<StudentResult> getAllResults() {
        return repository.findAll();
    }
    
    @GetMapping("/{regNo}")
    public ResponseEntity<StudentResult> getByRegistration(@PathVariable String regNo) {
        return repository.findByRegistrationNumber(regNo)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    public StudentResult createResult(@RequestBody StudentResult result) {
        result.calculateResults();
        return repository.save(result);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<StudentResult> updateResult(
            @PathVariable String id, @RequestBody StudentResult result) {
        return repository.findById(id)
                .map(existing -> {
                    result.setId(id);
                    result.calculateResults();
                    return ResponseEntity.ok(repository.save(result));
                })
                .orElse(ResponseEntity.notFound().build());
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteResult(@PathVariable String id) {
        repository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
