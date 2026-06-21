
import { LightningElement } from 'lwc';

export default class GrandChild extends LightningElement {
    handleSelect() {

        this.dispatchEvent(
            new CustomEvent('accountselected', {
                detail: {
                    accountId: '001ABC123',
                    accountName: 'Google'
                },
                bubbles: true,
                composed: true
            })
        );
    }
}