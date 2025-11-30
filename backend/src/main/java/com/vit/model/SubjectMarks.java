package com.vit.model;

public class SubjectMarks {
    private String subjectName;
    private double mseMarks;
    private double eseMarks;
    private double totalMarks;
    private String grade;

    // Getters
    public String getSubjectName() { return subjectName; }
    public double getMseMarks() { return mseMarks; }
    public double getEseMarks() { return eseMarks; }
    public double getTotalMarks() { return totalMarks; }
    public String getGrade() { return grade; }

    // Setters
    public void setSubjectName(String subjectName) { this.subjectName = subjectName; }
    public void setMseMarks(double mseMarks) { this.mseMarks = mseMarks; }
    public void setEseMarks(double eseMarks) { this.eseMarks = eseMarks; }
    public void setTotalMarks(double totalMarks) { this.totalMarks = totalMarks; }
    public void setGrade(String grade) { this.grade = grade; }

    public void calculateTotal() {
        this.totalMarks = this.mseMarks + this.eseMarks;
        this.grade = calculateGrade(this.totalMarks);
    }

    private String calculateGrade(double marks) {
        if (marks >= 90) return "S";
        if (marks >= 80) return "A";
        if (marks >= 70) return "B";
        if (marks >= 60) return "C";
        if (marks >= 50) return "D";
        if (marks >= 40) return "E";
        return "F";
    }
}
