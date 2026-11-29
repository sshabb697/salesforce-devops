/**
 * Budget and status helpers for Project__c.
 * Used in CLI, GitHub Actions, Azure DevOps and Copado labs.
 */
public with sharing class ProjectService {
    public static void validateBudgets(List<Project__c> projects) {
        if (projects == null) {
            return;
        }
        for (Project__c project : projects) {
            if (project.Budget__c != null && project.Budget__c < 0) {
                project.Budget__c.addError('Budget cannot be negative');
            }
        }
    }

    public static void applyDefaults(List<Project__c> projects) {
        if (projects == null) {
            return;
        }
        for (Project__c project : projects) {
            if (String.isBlank(project.Status__c)) {
                project.Status__c = 'Open';
            }
            if (String.isBlank(project.Health__c)) {
                project.Health__c = 'Green';
            }
        }
    }
}
