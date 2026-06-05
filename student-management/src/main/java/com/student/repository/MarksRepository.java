package com.student.repository;

import com.student.model.Marks;
import com.student.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MarksRepository extends JpaRepository<Marks, Long> {
    List<Marks> findByStudentOrderBySubject_NameAscExamTypeAsc(Student student);
    List<Marks> findByStudent(Student student);
}
