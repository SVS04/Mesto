const checkInputValidity = (input, settings) => {
    if (!input.validity.valid) {
        showInputError(input, input.validity.patternMismatch ? input.dataset.errorMessage : input.validationMessage, settings);
    } else {
        hideInputError(input, settings);
    }
};

const showInputError = (input, errorMessage, settings) => {
    const errorElement = document.querySelector(`#${input.id}-error`);
    errorElement.textContent = errorMessage;
    input.classList.add(settings.inputErrorClass);
    errorElement.classList.add(settings.errorClass);
};

export const enableValidation = (settings) => {
    const forms = document.querySelectorAll(settings.formSelector);

    forms.forEach((form) => {
        setEventListeners(form, settings);
    });
};

const setEventListeners = (form, settings) => {
    const inputs = Array.from(form.querySelectorAll(settings.inputSelector));
    const submitButton = form.querySelector(settings.submitButtonSelector);

    disableSubmitButton(submitButton, settings);

    inputs.forEach((input) => {
        input.addEventListener("input", () => {
            checkInputValidity(input, settings);
            toggleButtonState(inputs, submitButton, settings);
        });
    });
};

const hasInvalidInput = (inputs) => {
    return inputs.some((input) => !input.validity.valid);
};

const toggleButtonState = (inputs, button, settings) => {
    if (hasInvalidInput(inputs)) {
        disableSubmitButton(button, settings);    
    } else {
        enableSubmitButton(button, settings);
    }
};

const disableSubmitButton = (button, settings) => {
    button.classList.add(settings.inactiveButtonClass);
    button.disabled = true;
};

const enableSubmitButton = (button, settings) => {
    button.classList.remove(settings.inactiveButtonClass);
    button.disabled = false;
};

export const clearValidation = (form, settings) => {
    const inputs = Array.from(form.querySelectorAll(settings.inputSelector));
    const submitButton = form.querySelector(settings.submitButtonSelector);

    inputs.forEach((input) => {
        hideInputError(input, settings);
    });
    disableSubmitButton(submitButton, settings);
};


const hideInputError = (input, settings) => {
    const errorElement = document.querySelector(`#${input.id}-error`);
    input.classList.remove(settings.inputErrorClass);
    errorElement.classList.remove(settings.errorClass);
    errorElement.textContent = "";
};