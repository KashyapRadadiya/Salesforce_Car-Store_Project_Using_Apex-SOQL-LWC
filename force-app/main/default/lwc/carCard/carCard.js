import { LightningElement, api, wire } from 'lwc';

import { publish, MessageContext } from 'lightning/messageService';
import CAR_SELECTED from '@salesforce/messageChannel/carSelected__c';

export default class CarCard extends LightningElement {
    @api car;

    @wire(MessageContext)
    messageContext;

    handleSelect() {
        publish(this.messageContext, CAR_SELECTED, {car: this.car})
    }
}  