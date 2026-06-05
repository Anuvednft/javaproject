package com.student.service;

import com.student.model.Attendance;
import com.student.model.Student;
import com.student.model.Subject;
import com.student.repository.AttendanceRepository;
import com.student.repository.StudentRepository;
import com.student.repository.SubjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final StudentRepository studentRepository;
    private final SubjectRepository subjectRepository;

    public Attendance saveAttendance(Long studentId, Long subjectId, LocalDate date, Attendance.AttendanceStatus status) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        Subject subject = subjectRepository.findById(subjectId)
                .orElseThrow(() -> new RuntimeException("Subject not found"));

        Attendance attendance = Attendance.builder()
                .student(student)
                .subject(subject)
                .date(date)
                .status(status)
                .build();

        return attendanceRepository.save(attendance);
    }

    public List<Attendance> getAttendanceByStudent(Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return attendanceRepository.findByStudentOrderByDateDesc(student);
    }

    public List<Attendance> getAttendanceByDate(LocalDate date) {
        return attendanceRepository.findByDateOrderByStudent_NameAsc(date);
    }

    public double getAttendancePercentage(Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        long total = attendanceRepository.countTotal(student);
        if (total == 0) return 0.0;
        long present = attendanceRepository.countPresent(student);
        return (double) present / total * 100;
    }

    public void deleteAttendance(Long id) {
        attendanceRepository.deleteById(id);
    }
}
