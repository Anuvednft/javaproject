package com.student.repository;

import com.student.model.Attendance;
import com.student.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByStudentOrderByDateDesc(Student student);
    List<Attendance> findByDateOrderByStudent_NameAsc(LocalDate date);

    @Query("SELECT a FROM Attendance a WHERE a.student.id = :studentId AND a.subject.id = :subjectId ORDER BY a.date DESC")
    List<Attendance> findByStudentAndSubject(@Param("studentId") Long studentId, @Param("subjectId") Long subjectId);

    @Query("SELECT COUNT(a) FROM Attendance a WHERE a.student = :student AND a.status = 'PRESENT'")
    long countPresent(@Param("student") Student student);

    @Query("SELECT COUNT(a) FROM Attendance a WHERE a.student = :student")
    long countTotal(@Param("student") Student student);
}
