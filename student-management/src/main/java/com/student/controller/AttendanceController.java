package com.student.controller;

import com.student.model.Attendance;
import com.student.repository.StudentRepository;
import com.student.repository.SubjectRepository;
import com.student.service.AttendanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.time.LocalDate;
import java.util.List;

@Controller
@RequestMapping("/attendance")
@RequiredArgsConstructor
public class AttendanceController {

    private final AttendanceService attendanceService;
    private final StudentRepository studentRepository;
    private final SubjectRepository subjectRepository;

    @GetMapping("/mark")
    public String showMarkForm(Model model) {
        model.addAttribute("students", studentRepository.findByActiveTrue());
        model.addAttribute("subjects", subjectRepository.findAll());
        model.addAttribute("today", LocalDate.now());
        model.addAttribute("statuses", Attendance.AttendanceStatus.values());
        return "attendance/mark";
    }

    @PostMapping("/mark")
    public String markAttendance(
            @RequestParam Long studentId,
            @RequestParam Long subjectId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam Attendance.AttendanceStatus status,
            RedirectAttributes redirect) {
        try {
            attendanceService.saveAttendance(studentId, subjectId, date, status);
            redirect.addFlashAttribute("success", "Attendance marked successfully!");
        } catch (Exception e) {
            redirect.addFlashAttribute("error", e.getMessage());
        }
        return "redirect:/attendance/mark";
    }

    @GetMapping("/report")
    public String showReport(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            Model model) {
        LocalDate reportDate = date != null ? date : LocalDate.now();
        List<Attendance> records = attendanceService.getAttendanceByDate(reportDate);
        model.addAttribute("records", records);
        model.addAttribute("reportDate", reportDate);
        model.addAttribute("students", studentRepository.findByActiveTrue());
        return "attendance/report";
    }

    @PostMapping("/{id}/delete")
    public String deleteAttendance(@PathVariable Long id, RedirectAttributes redirect) {
        attendanceService.deleteAttendance(id);
        redirect.addFlashAttribute("success", "Record deleted.");
        return "redirect:/attendance/report";
    }
}
