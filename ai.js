"use strict";

/*
 * FLEX AI — AI Page Controller
 * Version: 1.0
 *
 * Purpose:
 * Controls the visual AI page.
 *
 * This module does NOT replace:
 * - AI Core
 * - Intent System
 * - Context System
 * - Safety
 * - Permission
 * - Voice Input
 * - Wake
 * - Voice Output
 * - Robot Integration
 */

(function () {

    const panel =
        document.getElementById("aiRobotPanel");

    const robotButton =
        document.getElementById("aiRobotButton");

    const statusText =
        document.getElementById("aiStatusText");

    const messageStatus =
        document.getElementById("aiMessageStatus");

    const message =
        document.getElementById("aiMessage");

    const stateCards =
        document.querySelectorAll(".state-card");


    if (!panel || !robotButton) {
        console.error(
            "FLEX AI Page: required UI elements missing."
        );

        return;
    }


    /* =====================================================
       STATE MAP
    ===================================================== */

    const STATE_MAP = Object.freeze({

        IDLE: "idle",
        LISTENING: "listening",
        THINKING: "thinking",
        SPEAKING: "speaking",
        HAPPY: "happy",
        SLEEPING: "sleeping"

    });


    const STATE_LABELS = Object.freeze({

        idle: "Ready",
        listening: "Listening...",
        thinking: "Thinking...",
        speaking: "Speaking...",
        happy: "Happy",
        sleeping: "Sleeping..."

    });


    const STATE_MESSAGES = Object.freeze({

        idle: "Say “Hey FLEX” anytime...",
        listening: "I'm listening...",
        thinking: "Understanding your request...",
        speaking: "FLEX is responding...",
        happy: "Glad I could help ♥",
        sleeping: "FLEX is resting..."

    });


    /* =====================================================
       VISUAL STATE
    ===================================================== */

    function setVisualState(
        state,
        customMessage = null
    ) {

        let normalized =
            String(state || "idle")
                .toLowerCase()
                .trim();


        if (!Object.prototype.hasOwnProperty.call(
            STATE_LABELS,
            normalized
        )) {

            normalized = "idle";

        }


        panel.classList.remove(
            "listening",
            "thinking",
            "speaking",
            "happy",
            "sleeping"
        );


        if (normalized !== "idle") {

            panel.classList.add(
                normalized
            );

        }


        stateCards.forEach(function (card) {

            card.classList.toggle(
                "active",
                card.dataset.state === normalized
            );

        });


        const label =
            STATE_LABELS[normalized];


        const text =
            customMessage ||
            STATE_MESSAGES[normalized];


        if (statusText) {

            statusText.textContent =
                label;

        }


        if (messageStatus) {

            messageStatus.textContent =
                normalized === "idle"
                    ? "● Ready"
                    : "● " + label;

        }


        if (message) {

            message.textContent =
                text;

        }

    }


    /* =====================================================
       ACTIVATE EXISTING FLEX AI
    ===================================================== */

    function activateAI() {

        try {

            const integration =
                window.FlexAIRobotIntegration;


            if (!integration) {

                setVisualState(
                    STATE_MAP.IDLE,
                    "FLEX AI is loading..."
                );

                return;

            }


            /*
             * User interaction gives the browser
             * a real gesture before voice activation.
             */

            if (
                typeof integration.wakeUp ===
                "function"
            ) {

                setVisualState(
                    STATE_MAP.LISTENING
                );


                const result =
                    integration.wakeUp();


                if (
                    result === false
                ) {

                    setVisualState(
                        STATE_MAP.IDLE,
                        "Voice input is not ready yet."
                    );

                }

                return;

            }


            if (
                typeof integration.listen ===
                "function"
            ) {

                setVisualState(
                    STATE_MAP.LISTENING
                );


                const result =
                    integration.listen();


                if (
                    result === false
                ) {

                    setVisualState(
                        STATE_MAP.IDLE,
                        "Voice input is not ready yet."
                    );

                }

                return;

            }


            setVisualState(
                STATE_MAP.IDLE,
                "Voice input is not available."
            );

        } catch (error) {

            console.error(
                "FLEX AI activation error:",
                error
            );


            setVisualState(
                STATE_MAP.IDLE,
                "Something went wrong with voice input."
            );

        }

    }


    /* =====================================================
       ROBOT BUTTON
    ===================================================== */

    robotButton.addEventListener(
        "click",
        activateAI
    );


    robotButton.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {

                event.preventDefault();

                activateAI();

            }

        }
    );


    /* =====================================================
       READ EXISTING INTEGRATION STATE
    ===================================================== */

    function syncIntegrationState() {

        const integration =
            window.FlexAIRobotIntegration;


        if (
            !integration ||
            typeof integration.getState !==
            "function"
        ) {

            return;

        }


        try {

            const state =
                integration.getState();


            if (!state) {
                return;
            }


            const rawState =
                String(
                    state.robotState ||
                    state.state ||
                    "IDLE"
                )
                .toUpperCase();


            let visualState =
                STATE_MAP.IDLE;


            if (
                rawState.includes("LISTEN")
            ) {

                visualState =
                    STATE_MAP.LISTENING;

            }

            else if (
                rawState.includes("THINK")
            ) {

                visualState =
                    STATE_MAP.THINKING;

            }

            else if (
                rawState.includes("SPEAK")
            ) {

                visualState =
                    STATE_MAP.SPEAKING;

            }

            else if (
                rawState.includes("HAPPY")
            ) {

                visualState =
                    STATE_MAP.HAPPY;

            }

            else if (
                rawState.includes("SLEEP")
            ) {

                visualState =
                    STATE_MAP.SLEEPING;

            }


            const response =
                state.lastResponse ||
                state.message ||
                null;


            setVisualState(
                visualState,
                response
            );

        } catch (error) {

            /*
             * UI sync errors must never
             * break FLEX AI.
             */

            console.debug(
                "FLEX AI UI sync:",
                error
            );

        }

    }


    /* =====================================================
       INITIALIZATION
    ===================================================== */

    function initialize() {

        setVisualState(
            STATE_MAP.IDLE,
            "Say “Hey FLEX” anytime..."
        );


        /*
         * Do NOT automatically call wakeUp()
         * here.
         *
         * Browser microphone permission and
         * SpeechRecognition should receive a
         * real user interaction first.
         */

        window.setInterval(
            syncIntegrationState,
            250
        );

    }


    if (
        document.readyState ===
        "loading"
    ) {

        document.addEventListener(
            "DOMContentLoaded",
            initialize,
            { once: true }
        );

    } else {

        initialize();

    }


    /* =====================================================
       PUBLIC UI API
    ===================================================== */

    window.FlexAIPage =
        Object.freeze({

            setState: setVisualState,
            activate: activateAI

        });

})();