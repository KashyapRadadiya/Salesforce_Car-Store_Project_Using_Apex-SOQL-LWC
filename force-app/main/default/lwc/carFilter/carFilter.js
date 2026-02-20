import { LightningElement, wire } from 'lwc';
import { getObjectInfo, getPicklistValues } from 'lightning/uiObjectInfoApi';

import { publish, MessageContext } from 'lightning/messageService';
import CAR_FILTER from '@salesforce/messageChannel/carFilter__c';

import CAR_OBJECT from '@salesforce/schema/Car__c';
import CATEGORY_FIELD from '@salesforce/schema/Car__c.Category__c';
import MAKE_FIELD from '@salesforce/schema/Car__c.Make__c';

export default class CarFilter extends LightningElement {
    searchKey = '';
    maxPrice = 999999;
    selectedCategories = [];
    selectedMakes = [];

    categoryOptions = []; // dynamic vlaues form picklist
    makeOptions = []; // dynamic values from picklist

    @wire(MessageContext)
    messageContext;

    @wire(getObjectInfo, { objectApiName: CAR_OBJECT })
    carObjectInfo;

    @wire(getPicklistValues, {
        recordTypeId: '$carObjectInfo.data.defaultRecordTypeId',
        fieldApiName: CATEGORY_FIELD
    })
    wiredCategories({ data, error }) {
        if (data) {
            this.categoryOptions = data.values.map(item => ({
                label: item.label,
                value: item.value
            }));
            // checkd all fields
            this.selectedCategories = this.categoryOptions.map(i=>i.value);
            this.dispatchFilters();
        }
        else if (error) {
            console.error('Category Picklist Error:', error);
        }
    }

    @wire(getPicklistValues, {
        recordTypeId: '$carObjectInfo.data.defaultRecordTypeId',
        fieldApiName: MAKE_FIELD
    })
    wiredMakes({ data, error }) {
        if (data) {
            this.makeOptions = data.values.map(item => ({
                label: item.label,
                value: item.value
            }));
            // checkd all fields
            this.selectedMakes = this.makeOptions.map(i=>i.value);
            this.dispatchFilters();
        }
        else if (error) {
            console.error('Make Picklist Error:', error);
        }
    }

    handleSearchChange(event) {
        this.searchKey = event.target.value;
        this.dispatchFilters();
        console.log('SearchKey:', this.searchKey)
    }

    handlePriceChange(event) {
        this.maxPrice = event.detail.value === 1000000 ? 999999 : event.detail.value;
        this.dispatchFilters();
        // console.log('MaxPrice:',this.maxPrice)
    }

    handleCategoryChange(event) {
        this.selectedCategories = event.detail.value;
        this.dispatchFilters();
        // console.log('Categories:', this.selectedCategories);
    }

    handleMakeChange(event) {
        this.selectedMakes = event.detail.value;
        this.dispatchFilters();
        // console.log('Makes:', this.selectedMakes);
    }

    dispatchFilters() {
        const filters = {
            searchKey: this.searchKey,
            maxPrice: this.maxPrice,
            categories: this.selectedCategories,
            makes: this.selectedMakes
        };

        publish(this.messageContext, CAR_FILTER, filters);

    }

}