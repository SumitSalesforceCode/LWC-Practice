import { LightningElement, api } from 'lwc';

export default class ChildCompImperative extends LightningElement {
   message = 'Waiting...';

    @api updateMessage() {
        this.message = 'Updated by Parent';
    }
}