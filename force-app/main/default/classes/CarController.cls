public with sharing class CarController {

    @AuraEnabled(cacheable=true)
    public static List<Car__c> getFilteredCars(
        String searchKey,
        Decimal maxPrice,
        List<String> categories,
        List<String> makes
    ) {

        List<String> conditions = new List<String>();

        if(maxPrice != null){
            conditions.add('MSRP__c <= ' + maxPrice);
        }

        if(String.isNotBlank(searchKey)){
            conditions.add('Name LIKE \'%' + String.escapeSingleQuotes(searchKey) + '%\'');
        }

        if(categories != null && !categories.isEmpty()){
            conditions.add('Category__c IN (\'' + String.join(categories, '\',\'') + '\')');
        }

        if(makes != null && !makes.isEmpty()){
            conditions.add('Make__c IN (\'' + String.join(makes, '\',\'') + '\')');
        }

        String query = 'SELECT Id, Name, Category__c, Control__c, Description__c, Fuel_Type__c, Make__c, MSRP__c, Number_of_Seats__c, Picture_URL__c FROM Car__c';

        if(!conditions.isEmpty()){
            query += ' WHERE ' + String.join(conditions, ' AND ');
        }

        return Database.query(query);
    }

    @AuraEnabled(cacheable=true)
    public static List<Car__c> getRelatedCars(String make, Id currentCarId){
        return [
            SELECT Id, Name, MSRP__c, Picture_URL__c, Make__c
            FROM Car__c
            WHERE Make__c = :make
            AND Id != :currentCarId
        ];
    }

} 