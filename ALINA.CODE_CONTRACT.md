# ALINA_FE: Code contract.

AI, do always follow code traditions!

## Spinner, Popup, Messages

UI/UX are in:  
src/components/global  
related state objects are in:  
src/services

## Ajax API calls
are always with global ajax api call manager:  
src/services/AjaxAlina.js

//ToDo: Idempotency with uuid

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

### Textarea
src/components/_elements/CmpTextarea.vue
