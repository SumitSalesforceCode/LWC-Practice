import { LightningElement } from 'lwc';

export default class ParentChildCompImperative extends LightningElement {

    handleClick() {
        const child = this.template.querySelector('c-child-comp-imperative');
        if (child) {
            child.updateMessage();
        }
    }
}