package com.student.controller;

import com.student.repository.StudentRepository;
import com.student.repository.SubjectRepository;
import com.student.service.MarksService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
@RequestMapping("/marks")
@RequiredArgsConstructor
public class MarksController {

    private final MarksService marksService;
    private final StudentRepository studentRepository;
    private final SubjectRepository subjectRepository;

    @GetMapping("/add")
    public String showAddForm(Model model) {
        model.addAttribute("students", studentRepository.findByActiveTrue());
        model.addAttribute("subjects", subjectRepository.findAll());
        model.addAttribute("examTypes", new String[]{"Quiz", "Mid-Term", "Final Exam", "Assignment", "Project"});
        return "marks/add";
    }

    @PostMapping("/add")
    public String addMarks(
            @RequestParam Long studentId,
            @RequestParam Long subjectId,
            @RequestParam String examType,
            @RequestParam Double marksObtained,
            @RequestParam Double maxMarks,
            RedirectAttributes redirect) {
        try {
            if (marksObtained > maxMarks) {
                redirect.addFlashAttribute("error", "Marks obtained cannot exceed max marks!");
                return "redirect:/marks/add";
            }
            marksService.saveMarks(studentId, subjectId, examType, marksObtained, maxMarks);
            redirect.addFlashAttribute("success", "Marks added successfully!");
        } catch (Exception e) {
            redirect.addFlashAttribute("error", e.getMessage());
        }
        return "redirect:/marks/add";
    }

    @GetMapping("/report/{studentId}")
    public String viewMarksReport(@PathVariable Long studentId, Model model) {
        var student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        model.addAttribute("student", student);
        model.addAttribute("marks", marksService.getMarksByStudent(studentId));
        model.addAttribute("avgPct", String.format("%.1f", marksService.getAveragePercentage(studentId)));
        return "marks/report";
    }

    @PostMapping("/{id}/delete")
    public String deleteMarks(@PathVariable Long id, @RequestParam Long studentId, RedirectAttributes redirect) {
        marksService.deleteMarks(id);
        redirect.addFlashAttribute("success", "Record deleted.");
        return "redirect:/marks/report/" + studentId;
    }
}
