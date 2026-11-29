/**
 * Calculates Project__c.Health__c from status and end date.
 * Capstone / Copado labs extend or wrap this with feature flags.
 */
public with sharing class ProjectHealth {
    public static void calculate(List<Project__c> projects) {
        if (projects == null) {
            return;
        }
        Date today = Date.today();
        for (Project__c project : projects) {
            project.Health__c = resolveHealth(project, today);
        }
    }

    @TestVisible
    private static String resolveHealth(Project__c project, Date today) {
        if (project.Status__c == 'Closed') {
            return 'Green';
        }
        if (project.Status__c == 'On Hold') {
            return 'Yellow';
        }
        if (project.End_Date__c != null && project.End_Date__c < today) {
            return 'Red';
        }
        if (project.End_Date__c != null && project.End_Date__c <= today.addDays(7)) {
            return 'Yellow';
        }
        return 'Green';
    }
}
