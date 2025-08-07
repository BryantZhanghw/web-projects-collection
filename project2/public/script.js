"use strict";
(function () {
    const hamburgerBtn = document.querySelector(".hamburger-btn");
    const mobileNav = document.getElementById("mobile-menu");
    if (hamburgerBtn) {
        hamburgerBtn.addEventListener("click", function () {
            const expanded = this.getAttribute("aria-expanded") === "true";
            this.setAttribute("aria-expanded", !expanded);
            mobileNav.classList.toggle("open");
        });
    }
    const subscribeDialog = document.getElementById("subscribe-dialog");
    if (subscribeDialog) {
        const subscribeButtons = document.querySelectorAll(".subscribe-btn");
        const dialogCancel = subscribeDialog.querySelector(".dialog-cancel");
        const subscribeForm = subscribeDialog.querySelector(".subscribe-form");

        subscribeButtons.forEach((btn) => {
            btn.addEventListener("click", function () {
                subscribeDialog.showModal();
            });
        });

        if (dialogCancel) {
            dialogCancel.addEventListener("click", function () {
                subscribeDialog.close();
            });
        }

        subscribeForm.addEventListener("submit", function (event) {
            const emailInput = document.getElementById("email");
            const confirmInput = document.getElementById("confirm-email");
            const emailValue = emailInput.value.trim();
            const confirmValue = confirmInput.value.trim();

            if (!emailValue.includes("@")) {
                alert("Email must have @ ");
                event.preventDefault();
                return;
            }
            if (emailValue !== confirmValue) {
                alert("not same");
                event.preventDefault();
                return;
            }
        });
    }
})();
