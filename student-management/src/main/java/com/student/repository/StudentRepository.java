package com.student.repository;

import com.student.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {
    List<Student> findByActiveTrue();
    boolean existsByEmail(String email);

    @Query("SELECT s FROM Student s WHERE s.active = true AND " +
           "(LOWER(s.name) LIKE LOWER(CONCAT('%', :q, '%')) OR " +
           "LOWER(s.course) LIKE LOWER(CONCAT('%', :q, '%')))")
    List<Student> searchStudents(@Param("q") String query);
}
