import { LightningElement, api, wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import { getRecord } from 'lightning/uiRecordApi';
import getRelatedCars from '@salesforce/apex/CarController.getRelatedCars';

const FIELDS = ['Car__c.Make__c'];

export default class RelatedCars extends NavigationMixin(LightningElement) {

    @api recordId;

    makeValue;
    cars;

    @wire(getRecord, { recordId: '$recordId', fields: FIELDS })
    carRecord({ data }) {
        if (data) {
            this.makeValue = data.fields.Make__c.value;
        }
    }

    @wire(getRelatedCars, { make: '$makeValue', currentCarId: '$recordId' })
    wiredCars({ data }) {
        if (data) {
            this.cars = data;
        }
    }

    get hasCars() {
        return this.cars && this.cars.length > 0;
    }

    navigateToCar(event) {
        const carId = event.currentTarget.dataset.id;

        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: carId,
                objectApiName: 'Car__c',
                actionName: 'view'
            }
        });
    }
}