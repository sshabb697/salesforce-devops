@IsTest
private class ProjectHealthTest {
    @IsTest
    static void closed_isGreen() {
        Project__c project = new Project__c(Status__c = 'Closed', End_Date__c = Date.today().addDays(-30));
        System.assertEquals('Green', ProjectHealth.resolveHealth(project, Date.today()));
    }

    @IsTest
    static void onHold_isYellow() {
        Project__c project = new Project__c(Status__c = 'On Hold');
        System.assertEquals('Yellow', ProjectHealth.resolveHealth(project, Date.today()));
    }

    @IsTest
    static void overdue_isRed() {
        Project__c project = new Project__c(Status__c = 'In Progress', End_Date__c = Date.today().addDays(-1));
        System.assertEquals('Red', ProjectHealth.resolveHealth(project, Date.today()));
    }

    @IsTest
    static void dueSoon_isYellow() {
        Project__c project = new Project__c(Status__c = 'Open', End_Date__c = Date.today().addDays(3));
        System.assertEquals('Yellow', ProjectHealth.resolveHealth(project, Date.today()));
    }

    @IsTest
    static void calculate_updatesList() {
        List<Project__c> projects = new List<Project__c>{
            new Project__c(Name = 'A', Status__c = 'Closed'),
            new Project__c(Name = 'B', Status__c = 'In Progress', End_Date__c = Date.today().addDays(-2))
        };
        ProjectHealth.calculate(projects);
        System.assertEquals('Green', projects[0].Health__c);
        System.assertEquals('Red', projects[1].Health__c);
    }
}
