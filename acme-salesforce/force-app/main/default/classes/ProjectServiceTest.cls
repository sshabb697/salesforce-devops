@IsTest
private class ProjectServiceTest {
    @IsTest
    static void validateBudgets_rejectsNegative() {
        Project__c project = new Project__c(Name = 'Bad Budget', Budget__c = -5);
        ProjectService.validateBudgets(new List<Project__c>{ project });
        System.assertEquals(true, project.hasErrors(), 'Negative budget should add an error');
    }

    @IsTest
    static void validateBudgets_allowsPositive() {
        Project__c project = new Project__c(Name = 'Good Budget', Budget__c = 1000);
        ProjectService.validateBudgets(new List<Project__c>{ project });
        System.assertEquals(false, project.hasErrors(), 'Positive budget should be valid');
    }

    @IsTest
    static void applyDefaults_setsStatusAndHealth() {
        Project__c project = new Project__c(Name = 'Defaults Only');
        ProjectService.applyDefaults(new List<Project__c>{ project });
        System.assertEquals('Open', project.Status__c);
        System.assertEquals('Green', project.Health__c);
    }

    @IsTest
    static void trigger_blocksNegativeBudgetOnInsert() {
        try {
            insert new Project__c(Name = 'Trigger Guard', Budget__c = -1, Project_Code__c = 'NEG-1');
            System.assert(false, 'Expected DmlException for negative budget');
        } catch (DmlException ex) {
            System.assert(ex.getMessage().contains('Budget cannot be negative'));
        }
    }

    @IsTest
    static void trigger_insertsValidProject() {
        Project__c project = new Project__c(
            Name = 'Website Refresh',
            Budget__c = 25000,
            Project_Code__c = 'WEB-001'
        );
        insert project;
        project = [
            SELECT Status__c, Health__c
            FROM Project__c
            WHERE Id = :project.Id
        ];
        System.assertEquals('Open', project.Status__c);
        System.assertEquals('Green', project.Health__c);
    }
}
