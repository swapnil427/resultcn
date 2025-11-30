package com.vit.repository;

import com.vit.model.StudentResult;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.Optional;

public interface StudentResultRepository extends MongoRepository<StudentResult, String> {
    Optional<StudentResult> findByRegistrationNumber(String registrationNumber);
}
