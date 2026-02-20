import { LightningElement, wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

import { subscribe, MessageContext } from 'lightning/messageService';
import CAR_SELECTED from '@salesforce/messageChannel/carSelected__c';

export default class CarDetail extends NavigationMixin(LightningElement) {

   selectedCar;
   subscription = null;

   @wire(MessageContext)
   messageContext;

   connectedCallback() {
      this.subscribeToSelectedCar();
   }

   subscribeToSelectedCar() {
      if (!this.subscription) {
         this.subscription = subscribe(this.messageContext, CAR_SELECTED, (message) => this.selectedCar = message.car);
      }
   }

   get hasCar() {
      return this.selectedCar != null;
   }

   navigateToRecord() {
      this[NavigationMixin.Navigate]({
         type: 'standard__recordPage',
         attributes: {
            recordId: this.selectedCar.Id,
            objectApiName: 'Car__c',
            actionName: 'view'
         }
      });
   }

}