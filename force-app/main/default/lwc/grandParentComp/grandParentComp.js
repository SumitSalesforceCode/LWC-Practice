import { LightningElement } from 'lwc';

export default class GrandParentComp extends LightningElement {
      selectedAccountName = '';

    handleAccountSelected(event) {

        console.log('Account Id : ',
            event.detail.accountId);

        console.log('Account Name : ',
            event.detail.accountName);

        this.selectedAccountName =
            event.detail.accountName;
    }
}