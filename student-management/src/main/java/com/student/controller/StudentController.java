package com.student.controller;

import com.student.model.Student;
import com.student.repository.SubjectRepository;
import com.student.service.AttendanceService;
import com.student.service.MarksService;
import com.student.service.StudentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.util.List;

@Controller
@RequestMapping("/students")
@RequiredArgsConstructor
public class StudentController {

    private final StudentService studentService;
    private final AttendanceService attendanceService;
    private final MarksService marksService;
    private final SubjectRepository subjectRepository;

    @GetMapping
    public String listStudents(@RequestParam(required = false) String search, Model model) {
        List<Student> students;
        if (search != null && !search.trim().isEmpty()) {
            students = studentService.searchStudents(search.trim());
            model.addAttribute("search", search);
        } else {
            students = studentService.getAllStudents();
        }
        model.addAttribute("students", students);
        model.addAttribute("totalCount", studentService.getTotalCount());
        return "students/list";
    }

    @GetMapping("/new")
    public String showCreateForm(Model model) {
        model.addAttribute("student", new Student());
        model.addAttribute("pageTitle", "Add New Student");
        return "students/form";
    }

    @PostMapping("/save")
    public String saveStudent(@Valid @ModelAttribute Student student, BindingResult result,
                              Model model, RedirectAttributes redirect) {
        if (result.hasErrors()) {
            model.addAttribute("pageTitle", student.getId() == null ? "Add New Student" : "Edit Student");
            return "students/form";
        }
        try {
            studentService.saveStudent(student);
            redirect.addFlashAttribute("success", "Student saved successfully!");
        } catch (RuntimeException e) {
            redirect.addFlashAttribute("error", e.getMessage());
        }
        return "redirect:/students";
    }

    @GetMapping("/{id}/edit")
    public String showEditForm(@PathVariable Long id, Model model) {
        Student student = studentService.getStudentById(id);
        model.addAttribute("student", student);
        model.addAttribute("pageTitle", "Edit Student");
        return "students/form";
    }

    @GetMapping("/{id}/view")
    public String viewStudent(@PathVariable Long id, Model model) {
        Student student = studentService.getStudentById(id);
        double attendancePct = attendanceService.getAttendancePercentage(id);
        double avgMarks = marksService.getAveragePercentage(id);
        model.addAttribute("student", student);
        model.addAttribute("attendancePct", String.format("%.1f", attendancePct));
        model.addAttribute("avgMarks", String.format("%.1f", avgMarks));
        model.addAttribute("marks", marksService.getMarksByStudent(id));
        model.addAttribute("attendance", attendanceService.getAttendanceByStudent(id));
        model.addAttribute("subjects", subjectRepository.findAll());
        return "students/view";
    }

    @PostMapping("/{id}/delete")
    public String deleteStudent(@PathVariable Long id, RedirectAttributes redirect) {
        studentService.deleteStudent(id);
        redirect.addFlashAttribute("success", "Student deleted successfully!");
        return "redirect:/students";
    }
}
