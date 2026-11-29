trigger ProjectTrigger on Project__c (before insert, before update) {
    if (Trigger.isBefore) {
        if (Trigger.isInsert) {
            ProjectService.applyDefaults(Trigger.new);
        }
        ProjectService.validateBudgets(Trigger.new);
        ProjectHealth.calculate(Trigger.new);
    }
}
