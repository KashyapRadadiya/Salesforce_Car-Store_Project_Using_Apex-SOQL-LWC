import { LightningElement, wire } from 'lwc';
// import getCars from '@salesforce/apex/CarController.getCars';
import getFilteredCars from '@salesforce/apex/CarController.getFilteredCars';

import { subscribe, MessageContext } from 'lightning/messageService';
import CAR_FILTER from '@salesforce/messageChannel/carFilter__c';

export default class CarList extends LightningElement {
    cars = [];
    selectedCar;
    subscription = null;

    @wire(MessageContext)
    messageContext;

    connectedCallback() {
        this.subscribeToFilter();

        // Load all cars initially
        this.loadCars({
            searchKey: '',
            maxPrice: null,
            categories: [],
            makes: []
        });
    }

    subscribeToFilter() {
        if (!this.subscription) {
            this.subscription = subscribe(this.messageContext, CAR_FILTER,
                (message) => this.loadCars(message)
            )
        }
    }

    loadCars(filters) {
        getFilteredCars({
            searchKey: filters.searchKey,
            maxPrice: filters.maxPrice,
            categories: filters.categories,
            makes: filters.makes
        })
            .then(result => this.cars = result)
            .catch(error => {
                console.error('Full Error:', JSON.stringify(error));
            });
    }

} 