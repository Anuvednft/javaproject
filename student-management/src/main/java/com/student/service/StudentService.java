package com.student.service;

import com.student.model.Student;
import com.student.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class StudentService {

    private final StudentRepository studentRepository;

    public List<Student> getAllStudents() {
        return studentRepository.findByActiveTrue();
    }

    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + id));
    }

    public Student saveStudent(Student student) {
        if (student.getId() == null && studentRepository.existsByEmail(student.getEmail())) {
            throw new RuntimeException("Email already registered");
        }
        return studentRepository.save(student);
    }

    public Student updateStudent(Long id, Student updated) {
        Student student = getStudentById(id);
        student.setName(updated.getName());
        student.setEmail(updated.getEmail());
        student.setPhone(updated.getPhone());
        student.setCourse(updated.getCourse());
        student.setYear(updated.getYear());
        student.setAddress(updated.getAddress());
        return studentRepository.save(student);
    }

    public void deleteStudent(Long id) {
        Student student = getStudentById(id);
        student.setActive(false); // Soft delete
        studentRepository.save(student);
    }

    public List<Student> searchStudents(String query) {
        return studentRepository.searchStudents(query);
    }

    public long getTotalCount() {
        return studentRepository.findByActiveTrue().size();
    }
}
