package com.student.controller;

import com.student.repository.AttendanceRepository;
import com.student.service.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
@RequiredArgsConstructor
public class HomeController {

    private final StudentService studentService;
    private final AttendanceRepository attendanceRepository;

    @GetMapping("/")
    public String dashboard(Model model) {
        model.addAttribute("totalStudents", studentService.getTotalCount());
        model.addAttribute("totalAttendance", attendanceRepository.count());
        model.addAttribute("recentStudents", studentService.getAllStudents().stream().limit(5).toList());
        return "index";
    }
}
