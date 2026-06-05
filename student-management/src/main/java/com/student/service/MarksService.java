package com.student.service;

import com.student.model.Marks;
import com.student.model.Student;
import com.student.model.Subject;
import com.student.repository.MarksRepository;
import com.student.repository.StudentRepository;
import com.student.repository.SubjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MarksService {

    private final MarksRepository marksRepository;
    private final StudentRepository studentRepository;
    private final SubjectRepository subjectRepository;

    public Marks saveMarks(Long studentId, Long subjectId, String examType, Double marksObtained, Double maxMarks) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        Subject subject = subjectRepository.findById(subjectId)
                .orElseThrow(() -> new RuntimeException("Subject not found"));

        Marks marks = Marks.builder()
                .student(student)
                .subject(subject)
                .examType(examType)
                .marksObtained(marksObtained)
                .maxMarks(maxMarks)
                .build();

        return marksRepository.save(marks);
    }

    public List<Marks> getMarksByStudent(Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return marksRepository.findByStudentOrderBySubject_NameAscExamTypeAsc(student);
    }

    public double getAveragePercentage(Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        List<Marks> marksList = marksRepository.findByStudent(student);
        if (marksList.isEmpty()) return 0;
        return marksList.stream().mapToDouble(Marks::getPercentage).average().orElse(0);
    }

    public void deleteMarks(Long id) {
        marksRepository.deleteById(id);
    }
}
