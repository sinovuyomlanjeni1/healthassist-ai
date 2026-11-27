
"use strict";

/* =========================================================
   CONFIGURATION
   ========================================================= */

const API_BASE_URL = "/api";
const USER_KEY = "healthAssistUser";

let currentUser = null;

/* =========================================================
   INITIALIZATION
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    registerFormListeners();
    registerNavigationListeners();
    updateCurrentYear();
    handleInitialScreen();
});

function registerFormListeners() {
    const forms = [
        ["loginForm", handleLogin],
        ["registerForm", handleRegister],
        ["forgotPasswordForm", handleForgotPassword],
        ["resetPasswordForm", handleResetPassword],
        ["symptomForm", handleSymptomAnalysis],
        ["clinicSearchForm", handleClinicSearch]
    ];

    forms.forEach(([id, handler]) => {
        const form = document.getElementById(id);

        if (form) {
            form.addEventListener("submit", handler);
        }
    });
}

function registerNavigationListeners() {
    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("siteNavigation");

    if (menuToggle && navigation) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navigation.classList.toggle("active");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navigation.addEventListener("click", event => {
            if (event.target.closest("button")) {
                closeMenu();
            }
        });
    }
}

function updateCurrentYear() {
    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

function handleInitialScreen() {
    currentUser = readStoredUser();

    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const requestedScreen = params.get("screen");

    updateNavigation();
    updateWelcomeMessage();

    if (token || requestedScreen === "resetPasswordScreen") {
        showScreen("resetPasswordScreen");
        return;
    }

    if (requestedScreen === "forgotPasswordScreen") {
        showScreen("forgotPasswordScreen");
        return;
    }

    showScreen(currentUser ? "dashboardScreen" : "homeScreen");
}

/* =========================================================
   SCREEN NAVIGATION
   ========================================================= */

function showScreen(screenId) {
    const screens = document.querySelectorAll(".screen");
    const targetScreen = document.getElementById(screenId);

    if (!targetScreen) {
        console.error(`Screen not found: ${screenId}`);
        return;
    }

    screens.forEach(screen => screen.classList.add("hidden"));
    targetScreen.classList.remove("hidden");

    closeMenu();

    if (screenId === "resetPasswordScreen") {
        const tokenInput = document.getElementById("resetToken");
        const params = new URLSearchParams(window.location.search);

        if (tokenInput) {
            tokenInput.value = params.get("token") || "";
        }
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function navigateTo(screenId) {
    const protectedScreens = [
        "dashboardScreen",
        "symptomScreen",
        "resultScreen",
        "clinicScreen",
        "assessmentHistoryScreen"
    ];

    if (protectedScreens.includes(screenId) && !currentUser) {
        showScreen("loginScreen");
        return;
    }

    showScreen(screenId);
}

function toggleMenu() {
    const navigation = document.getElementById("siteNavigation");
    const menuToggle = document.getElementById("menuToggle");

    if (!navigation || !menuToggle) return;

    const isOpen = navigation.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
}

function closeMenu() {
    const navigation = document.getElementById("siteNavigation");
    const menuToggle = document.getElementById("menuToggle");

    if (navigation) navigation.classList.remove("active");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
}

/* =========================================================
   LOGIN
   ========================================================= */

async function handleLogin(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const email = getValue(form, "email");
    const password = getValue(form, "password");
    const message = document.getElementById("loginMessage");
    const button = form.querySelector('[type="submit"]');

    clearMessage(message);

    if (!email || !password) {
        setMessage(message, "Enter your email address and password.", "error");
        return;
    }

    setBusy(button, true, "Signing in...");

    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await parseResponse(response);

        if (!response.ok) {
            throw new Error(getErrorMessage(
                data,
                "Unable to sign in. Check your email and password."
            ));
        }


const user = data.user || data;

currentUser = {
    id: user.userId ?? user.id ?? null,
    name: user.name || user.fullName ||
        [user.firstName, user.lastName].filter(Boolean).join(" ") ||
        email.split("@")[0],
    email: user.email || email
};


        storeUser(currentUser);
        form.reset();

        updateNavigation();
        updateWelcomeMessage();
        showScreen("dashboardScreen");

    } catch (error) {
        setMessage(message, friendlyError(error), "error");
    } finally {
        setBusy(button, false);
    }
}

/* =========================================================
   REGISTRATION
   ========================================================= */

async function handleRegister(event) {
    event.preventDefault();

    const form = event.currentTarget;

    const firstName = getValue(form, "firstName");
    const lastName = getValue(form, "lastName");
    const email = getValue(form, "email");
    const phoneNumber = getValue(form, "phoneNumber");
    const password = getValue(form, "password");
    const confirmPassword = getValue(form, "confirmPassword");

    const message = document.getElementById("registerMessage");
    const button = form.querySelector('[type="submit"]');

    clearMessage(message);

    if (!firstName || !lastName || !email ||
        !phoneNumber || !password || !confirmPassword) {
        setMessage(message, "Please complete all required fields.", "error");
        return;
    }

    if (!isValidEmail(email)) {
        setMessage(message, "Enter a valid email address.", "error");
        return;
    }

    if (password.length < 8) {
        setMessage(message, "Your password must contain at least 8 characters.", "error");
        return;
    }

    if (password !== confirmPassword) {
        setMessage(message, "Your passwords do not match.", "error");
        return;
    }

    setBusy(button, true, "Creating account...");

    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                firstName,
                lastName,
                email,
                phoneNumber,
                password
            })
        });

        const data = await parseResponse(response);

        if (!response.ok) {
            throw new Error(getErrorMessage(data, "Unable to create your account."));
        }

        form.reset();

        setMessage(
            message,
            data.message || "Your account has been created. You can now sign in.",
            "success"
        );

    } catch (error) {
        setMessage(message, friendlyError(error), "error");
    } finally {
        setBusy(button, false);
    }
}

/* =========================================================
   FORGOT PASSWORD
   ========================================================= */

function openForgotPassword() {
    const loginEmail = document.getElementById("loginEmail");
    const forgotEmail = document.getElementById("forgotPasswordEmail");

    if (loginEmail && forgotEmail) {
        forgotEmail.value = loginEmail.value.trim();
    }

    clearMessage(document.getElementById("forgotPasswordMessage"));
    showScreen("forgotPasswordScreen");
}

function showForgotPasswordMessage() {
    openForgotPassword();
}

async function handleForgotPassword(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const email = getValue(form, "email");
    const message = document.getElementById("forgotPasswordMessage");
    const button = form.querySelector('[type="submit"]');

    clearMessage(message);

    if (!isValidEmail(email)) {
        setMessage(message, "Enter a valid email address.", "error");
        return;
    }

    setBusy(button, true, "Sending reset link...");

    try {
        const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email })
        });

        const data = await parseResponse(response);

        if (!response.ok) {
            throw new Error(getErrorMessage(
                data,
                "Unable to process your request. Please try again."
            ));
        }

        setMessage(
            message,
            data.message ||
                "If an account exists for that email, a password reset link will be sent.",
            "success"
        );

    } catch (error) {
        setMessage(message, friendlyError(error), "error");
    } finally {
        setBusy(button, false);
    }
}

/* =========================================================
   RESET PASSWORD
   ========================================================= */

async function handleResetPassword(event) {
    event.preventDefault();

    const form = event.currentTarget;

    const tokenInput = document.getElementById("resetToken");
    const newPassword = getValue(form, "newPassword");
    const confirmPassword = getValue(form, "confirmPassword");

    const token = tokenInput ? tokenInput.value.trim() : "";
    const message = document.getElementById("resetPasswordMessage");
    const button = form.querySelector('[type="submit"]');

    clearMessage(message);

    if (!token) {
        setMessage(
            message,
            "The reset token is missing. Please request a new reset link.",
            "error"
        );
        return;
    }

    if (newPassword.length < 8) {
        setMessage(message, "Your new password must contain at least 8 characters.", "error");
        return;
    }

    if (newPassword !== confirmPassword) {
        setMessage(message, "Your passwords do not match.", "error");
        return;
    }

    setBusy(button, true, "Resetting password...");

    try {
        const response = await fetch(`${API_BASE_URL}/auth/reset-password`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token, newPassword })
        });

        const data = await parseResponse(response);

        if (!response.ok) {
            throw new Error(getErrorMessage(
                data,
                "Unable to reset your password. Your link may have expired."
            ));
        }

        form.reset();

        setMessage(
            message,
            data.message || "Your password has been reset. You can now sign in.",
            "success"
        );

        window.history.replaceState(
            {},
            document.title,
            window.location.pathname
        );

        window.setTimeout(() => {
            clearMessage(message);
            showScreen("loginScreen");
        }, 2500);

    } catch (error) {
        setMessage(message, friendlyError(error), "error");
    } finally {
        setBusy(button, false);
    }
}

/* =========================================================
   SYMPTOM ANALYSIS
   ========================================================= */

function openSymptomScreen() {
    if (!currentUser) {
        showScreen("loginScreen");
        return;
    }

    clearSymptomResult();
    clearMessage(document.getElementById("symptomMessage"));
    showScreen("symptomScreen");
}


async function openAssessmentHistory() {

    if (!currentUser || currentUser.id == null) {
        showScreen("loginScreen");
        return;
    }

    navigateTo("assessmentHistoryScreen");

    const historyList = document.getElementById("assessmentHistoryList");
    const message = document.getElementById("historyMessage");

    historyList.innerHTML = `
        <div class="empty-state">Loading your assessment history...</div>
    `;

    clearMessage(message);

    try {
        const response = await fetch(
            `${API_BASE_URL}/assessments/${encodeURIComponent(currentUser.id)}`
        );

        const data = await parseResponse(response);

        if (!response.ok) {
            throw new Error(
                getErrorMessage(data, "Unable to load your assessment history.")
            );
        }

        renderAssessmentHistory(data);

    } catch (error) {
        historyList.innerHTML = "";
        setMessage(
            message,
            friendlyError(error),
            "error"
        );
    }
}

function renderAssessmentHistory(assessments) {

    const historyList = document.getElementById("assessmentHistoryList");

    historyList.innerHTML = "";

    if (!Array.isArray(assessments) || assessments.length === 0) {
        historyList.innerHTML = `
            <div class="empty-state">
                <h3>No previous assessments</h3>
                <p>You have not submitted any symptom assessments yet.</p>
            </div>
        `;
        return;
    }

    assessments.forEach(assessment => {

        const card = document.createElement("article");
        card.className = "assessment-history-card";

        const heading = document.createElement("div");
        heading.className = "assessment-history-heading";

        const title = document.createElement("h3");
        title.textContent = `Assessment #${assessment.assessmentId}`;

        const risk = document.createElement("span");
        risk.className = "assessment-risk";
        risk.textContent = assessment.riskLevel || "Not available";

        const date = document.createElement("p");
        date.className = "assessment-history-date";

        const assessmentDate = assessment.assessmentDate
            ? new Date(assessment.assessmentDate)
            : null;

        date.textContent = assessmentDate && !isNaN(assessmentDate)
            ? assessmentDate.toLocaleString()
            : "Date not available";

        const symptomsHeading = document.createElement("strong");
        symptomsHeading.textContent = "Symptoms";

        const symptoms = document.createElement("p");
        symptoms.textContent = assessment.symptoms || "Not available";

        heading.append(title, risk);
        card.append(heading, date, symptomsHeading, symptoms);

        historyList.appendChild(card);
    });
}


async function handleSymptomAnalysis(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const message = document.getElementById("symptomMessage");
    const button = form.querySelector('[type="submit"]');

    clearMessage(message);

    // Collect all checked symptom options as an array.
    const symptoms = Array.from(
        form.querySelectorAll('input[name="symptoms"]:checked')
    ).map(input => input.value);

    if (symptoms.length === 0) {
        setMessage(message, "Please select at least one symptom.", "error");
        return;
    }

    // Get the logged-in user's ID.
    if (!currentUser || currentUser.id == null) {
        setMessage(
            message,
            "Your account ID is missing. Please log in again.",
            "error"
        );
        return;
    }

    const ageValue = getValue(form, "age");
    const gender = getValue(form, "gender");
    const duration = getValue(form, "duration");

    const payload = {
        symptoms: symptoms.join(", "),
        age: ageValue ? Number(ageValue) : null,
        gender: gender || null,
        duration: duration || null
    };

    setBusy(button, true, "Analysing symptoms...");

    try {
        const response = await fetch(
            `${API_BASE_URL}/assessments/${encodeURIComponent(currentUser.id)}`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            }
        );

        const data = await parseResponse(response);

        if (!response.ok) {
            throw new Error(
                getErrorMessage(
                    data,
                    "Unable to analyse your symptoms right now."
                )
            );
        }

        renderSymptomResult(data);
        showScreen("resultScreen");

    } catch (error) {
        setMessage(message, friendlyError(error), "error");
    } finally {
        setBusy(button, false);
    }
}


function renderSymptomResult(data) {
    const resultContainer = document.getElementById("symptomResult");
    const detailsContainer = document.getElementById("resultDetails");
    const diseaseElement = document.getElementById("resultDisease");
    const recommendationElement = document.getElementById("resultRecommendation");
    const disclaimerElement = document.getElementById("medicalDisclaimer");

     const possibleConditions =
         data.preliminaryAssessment ??
         data.possibleConditions ??
         data.conditions ??
         data.assessment ??
         data.summary;


    const recommendation =
        data.recommendation ?? data.advice ?? data.recommendedAction;

    if (resultContainer) {
        resultContainer.classList.remove("hidden");
    }

    if (diseaseElement) {
        diseaseElement.textContent = formatValue(
            possibleConditions || "No possible conditions were provided."
        );
    }

    if (recommendationElement) {
        recommendationElement.textContent = formatValue(
            recommendation || "Consult a qualified healthcare professional for advice."
        );
    }

    if (detailsContainer) {
        detailsContainer.querySelectorAll("[data-generated-detail]")
            .forEach(element => element.remove());

        const details = [
            ["Assessment", data.assessment],
            ["Risk level", data.riskLevel],
            ["Additional information", data.details]
        ];

        details.forEach(([label, value]) => {
            if (value === undefined || value === null || value === "") return;

            const paragraph = document.createElement("p");
            paragraph.dataset.generatedDetail = "true";

            const strong = document.createElement("strong");
            strong.textContent = `${label}: `;

            const text = document.createElement("span");
            text.textContent = formatValue(value);

            paragraph.append(strong, text);
            detailsContainer.appendChild(paragraph);
        });
    }

    if (disclaimerElement) {
        disclaimerElement.textContent = data.disclaimer ||
            "This is preliminary guidance, not a diagnosis. Consult a qualified healthcare professional. Seek urgent help for severe or worsening symptoms.";
    }
}

function clearSymptomResult() {
    const diseaseElement = document.getElementById("resultDisease");
    const recommendationElement = document.getElementById("resultRecommendation");
    const detailsContainer = document.getElementById("resultDetails");
    const disclaimerElement = document.getElementById("medicalDisclaimer");

    if (diseaseElement) diseaseElement.textContent = "No result yet";

    if (recommendationElement) {
        recommendationElement.textContent =
            "Complete a symptom assessment to view preliminary guidance.";
    }

    if (detailsContainer) {
        detailsContainer.querySelectorAll("[data-generated-detail]")
            .forEach(element => element.remove());
    }

    if (disclaimerElement) {
        disclaimerElement.textContent =
            "This is not a medical diagnosis. Only a qualified healthcare professional can assess your condition.";
    }

    clearMessage(document.getElementById("symptomMessage"));
}

/* =========================================================
   CLINIC SEARCH
   ========================================================= */

async function handleClinicSearch(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const location = getValue(form, "location");
    const message = document.getElementById("clinicMessage");
    const resultsContainer = document.getElementById("clinicResults");
    const button = form.querySelector('[type="submit"]');

    clearMessage(message);

    if (!location) {
        setMessage(message, "Please enter a location.", "error");
        return;
    }

    setBusy(button, true, "Searching...");

    try {
        const response = await fetch(
            `${API_BASE_URL}/clinics?location=${encodeURIComponent(location)}`,
            { headers: { "Accept": "application/json" } }
        );

        const data = await parseResponse(response);

        if (!response.ok) {
            throw new Error(getErrorMessage(data, "Unable to search for clinics."));
        }

        renderClinicResults(data);

    } catch (error) {
        if (resultsContainer) resultsContainer.innerHTML = "";
        setMessage(message, friendlyError(error), "error");
    } finally {
        setBusy(button, false);
    }
}

function renderClinicResults(data) {
    const container = document.getElementById("clinicResults");

    if (!container) return;

    container.replaceChildren();

    const clinics = Array.isArray(data)
        ? data
        : Array.isArray(data.clinics)
            ? data.clinics
            : [];

    if (clinics.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "empty-state";
        emptyMessage.textContent = "No clinics were found for that location.";
        container.appendChild(emptyMessage);
        return;
    }

    clinics.forEach(clinic => {
        const card = document.createElement("article");
        card.className = "clinic-card";

        const heading = document.createElement("h3");
        heading.textContent = clinic.name || clinic.clinicName || "Clinic";
        card.appendChild(heading);

        appendDetail(card, "Address", clinic.address);
        appendDetail(card, "Location", clinic.location);
        appendDetail(card, "Contact number", clinic.contactNumber);
        appendDetail(card, "Email", clinic.email);
        appendDetail(card, "Services", clinic.services);

        if (clinic.website) {
            try {
                const websiteUrl = new URL(clinic.website);

                if (["http:", "https:"].includes(websiteUrl.protocol)) {
                    const link = document.createElement("a");
                    link.href = websiteUrl.href;
                    link.textContent = "Visit website";
                    link.target = "_blank";
                    link.rel = "noopener noreferrer";
                    card.appendChild(link);
                }
            } catch {
                // Ignore invalid website URLs.
            }
        }

        container.appendChild(card);
    });
}

/* =========================================================
   SESSION AND LOGOUT
   ========================================================= */

function logout() {
    currentUser = null;
    localStorage.removeItem(USER_KEY);

    updateNavigation();
    showScreen("homeScreen");
}

function storeUser(user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
}

function readStoredUser() {
    try {
        const stored = localStorage.getItem(USER_KEY);
        return stored ? JSON.parse(stored) : null;
    } catch (error) {
        console.error("Unable to read stored user:", error);
        localStorage.removeItem(USER_KEY);
        return null;
    }
}

function updateWelcomeMessage() {
    const element = document.getElementById("welcomeMessage");

    if (element) {
        element.textContent = currentUser
            ? `Welcome, ${currentUser.name || "User"}!`
            : "Welcome";
    }
}

function updateNavigation() {
    document.querySelectorAll(".logged-in-only").forEach(element => {
        element.classList.toggle("hidden", !currentUser);
    });

    document.querySelectorAll(".logged-out-only").forEach(element => {
        element.classList.toggle("hidden", Boolean(currentUser));
    });
}

/* =========================================================
   GENERAL HELPERS
   ========================================================= */

function getValue(form, name) {
    if (!form) return "";

    const field = form.elements.namedItem(name);

    if (!field || typeof field.value !== "string") return "";

    return field.value.trim();
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function formatValue(value) {
    if (Array.isArray(value)) {
        return value.map(item => {
            if (item && typeof item === "object") {
                return Object.entries(item)
                    .map(([key, val]) => `${key}: ${String(val)}`)
                    .join(", ");
            }

            return String(item);
        }).join("; ");
    }

    if (value && typeof value === "object") {
        return Object.entries(value)
            .map(([key, val]) => `${key}: ${String(val)}`)
            .join("; ");
    }

    return String(value);
}

function appendDetail(container, label, value) {
    if (value === undefined || value === null || value === "") return;

    const paragraph = document.createElement("p");
    const strong = document.createElement("strong");

    strong.textContent = `${label}: `;

    const text = document.createElement("span");
    text.textContent = formatValue(value);

    paragraph.append(strong, text);
    container.appendChild(paragraph);
}

function setMessage(element, message, type = "info") {
    if (!element) return;

    element.textContent = message;
    element.classList.remove("hidden", "success", "error", "info");
    element.classList.add(type);
    element.setAttribute("role", type === "error" ? "alert" : "status");
}

function clearMessage(element) {
    if (!element) return;

    element.textContent = "";
    element.classList.add("hidden");
    element.classList.remove("success", "error", "info");
}

function setBusy(button, busy, busyText = "Please wait...") {
    if (!button) return;

    if (busy) {
        if (!button.disabled) {
            button.dataset.originalText = button.textContent;
        }

        button.disabled = true;
        button.textContent = busyText;
    } else {
        button.disabled = false;

        if (button.dataset.originalText !== undefined) {
            button.textContent = button.dataset.originalText;
            delete button.dataset.originalText;
        }
    }
}

async function parseResponse(response) {
    const contentType = response.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
        return response.json();
    }

    const text = await response.text();
    return text ? { message: text } : {};
}

function getErrorMessage(data, fallback) {
    if (typeof data === "string" && data.trim()) {
        return data;
    }

    if (data && typeof data === "object") {
        return data.message || data.error || data.detail || fallback;
    }

    return fallback;
}

function friendlyError(error) {
    if (error instanceof TypeError) {
        return "Unable to connect to the server. Check that HealthAssist AI is running and try again.";
    }

    return error.message || "Something went wrong. Please try again.";
}
