# ALINA_FE: Code contract.

# Global page things.

## Spinner, Popup, Messages

are in:  
src/components/global  
related state objects are in:  
src/services

## Ajax API calls
are always done with global ajax api call manager:  
src/services/AjaxAlina.js

## Form elements must be re-used from:
src/components/_elements  

### Input
src/components/_elements/CmpInput.vue

### Select
src/components/_elements/CmpSelect

### Date Picker
src/components/_elements/CmpDate.vue

### File related features
src/components/_elements/CmpFileManager

### Text Editor WYSIWYG
src/components/_elements/BorgEditor

//ToDo: textarea
