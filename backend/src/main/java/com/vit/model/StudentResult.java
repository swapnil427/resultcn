package com.vit.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.List;

@Document(collection = "student_results")
public class StudentResult {
    @Id
    private String id;
    private String registrationNumber;
    private String studentName;
    private String semester;
    private List<SubjectMarks> subjects;
    private double sgpa;
    private double percentage;
    private String overallGrade;

    // Getters
    public String getId() { return id; }
    public String getRegistrationNumber() { return registrationNumber; }
    public String getStudentName() { return studentName; }
    public String getSemester() { return semester; }
    public List<SubjectMarks> getSubjects() { return subjects; }
    public double getSgpa() { return sgpa; }
    public double getPercentage() { return percentage; }
    public String getOverallGrade() { return overallGrade; }

    // Setters
    public void setId(String id) { this.id = id; }
    public void setRegistrationNumber(String registrationNumber) { this.registrationNumber = registrationNumber; }
    public void setStudentName(String studentName) { this.studentName = studentName; }
    public void setSemester(String semester) { this.semester = semester; }
    public void setSubjects(List<SubjectMarks> subjects) { this.subjects = subjects; }
    public void setSgpa(double sgpa) { this.sgpa = sgpa; }
    public void setPercentage(double percentage) { this.percentage = percentage; }
    public void setOverallGrade(String overallGrade) { this.overallGrade = overallGrade; }

    public void calculateResults() {
        double totalMarks = 0;
        for (SubjectMarks subject : subjects) {
            subject.calculateTotal();
            totalMarks += subject.getTotalMarks();
        }
        this.percentage = totalMarks / subjects.size();
        this.sgpa = (this.percentage / 10);
        this.overallGrade = calculateOverallGrade(this.percentage);
    }

    private String calculateOverallGrade(double percentage) {
        if (percentage >= 90) return "S";
        if (percentage >= 80) return "A";
        if (percentage >= 70) return "B";
        if (percentage >= 60) return "C";
        if (percentage >= 50) return "D";
        if (percentage >= 40) return "E";
        return "F";
    }
}
