"use client";
import { useState } from "react";
import styles from "./style.module.scss";
import { Button } from "../button";

// Example usage of the Popover component:
// Layout_1
/*
<Popover
    isOpen={showPopup}
    onClose={() => setShowPopup(false)}
    screens={[
        {
            text: 'Are you sure you want to delete this user?',
            buttons: { yes: 'Yes', no: 'No' },
        },
    ]}
    onSubmit={(value) => console.log('Result:', value)} // true / false
/>
*/
// Layout_2 - Multi-step with validation
/*
<Popover
  isOpen={showPopup}
  onClose={() => setShowPopup(false)}
  screens={[
    {
      text: "Step 1: Validate email",
      buttons: { next: "Continue" },
      onNext: async () => {
        const emailValid = true; // Replace with real validation logic
        return emailValid; // Return true if valid, false otherwise
      },
      errorMessage: "Invalid email address. Please check and try again.",
    },
    {
      text: "Step 2: Save progress",
      buttons: { previous: "Back", next: "Next" },
      onNext: async () => {
        // Simulate async operation
        await new Promise((res) => setTimeout(res, 1000));
        return true;
      },
    },
    {
      text: "Step 3: Finish",
      buttons: { previous: "Back", submit: "Done" },
      onSubmit: async () => {
        const success = Math.random() > 0.5;
        return success; // Return false to display error message
      },
      errorMessage: "Submission failed. Please try again.",
    },
  ]}
  onSubmit={(value) => console.log("Popover completed:", value)}
/>
*/

export default function Popover({
    isOpen,
    onClose,
    allowCrossPopup = true,
    screens = [],
    onSubmit,
}) {
    const [step, setStep] = useState(0);
    const [error, setError] = useState(""); // ✅ track error messages

    if (!isOpen) return null;

    const currentScreen = screens[step];

    const handleYesNo = (value) => {
        onSubmit(value);
        onClose();
    };

    const handleNext = async () => {
        setError(""); // reset error
        if (currentScreen.onNext) {
            try {
                const result = await currentScreen.onNext();
                if (result === false) {
                    setError(currentScreen.errorMessage || "Something went wrong!");
                    return; // ❌ stay on same screen
                }
            } catch (err) {
                setError(currentScreen.errorMessage || err.message);
                return; // ❌ stay on same screen
            }
        }
        if (step < screens.length - 1) setStep((s) => s + 1);
    };

    const handlePrevious = async () => {
        setError("");
        if (currentScreen.onPrev) {
            try {
                const result = await currentScreen.onPrev();
                if (result === false) {
                    setError(currentScreen.errorMessage || "Cannot go back!");
                    return;
                }
            } catch (err) {
                setError(currentScreen.errorMessage || err.message);
                return;
            }
        }
        if (step > 0) setStep((s) => s - 1);
    };

    const handleSubmit = async () => {
        setError("");
        if (currentScreen.onSubmit) {
            try {
                const result = await currentScreen.onSubmit();
                if (result === false) {
                    setError(currentScreen.errorMessage || "Submission failed!");
                    return;
                }
            } catch (err) {
                setError(currentScreen.errorMessage || err.message);
                return;
            }
        }
        onSubmit(true);
        onClose();
    };

    return (
        <div className={styles.overlay}>
            <div className={styles.popover}>
                {allowCrossPopup &&
                    <button className={styles.closeButton} onClick={onClose} aria-label="Close">
                        ✕
                    </button>}
                <p className={styles.text}>{currentScreen.text}</p>

                {/* ✅ Show error if present */}
                {error && <p className={styles.error}>{error}</p>}

                <div className={styles.actions}>
                    {/* Yes/No mode */}
                    {currentScreen.buttons?.yes && currentScreen.buttons?.no ? (
                        <>
                            <Button
                                size='lg'
                                onClick={() => handleYesNo(true)}
                            >
                                {currentScreen.buttons.yes}
                            </Button>
                            <Button
                                size='lg'
                                onClick={() => handleYesNo(false)}
                            >
                                {currentScreen.buttons.no}
                            </Button>
                        </>
                    ) : (
                        <>
                            {step > 0 && (
                                <Button size='lg' onClick={handlePrevious}>
                                    {currentScreen.buttons?.previous || "Previous"}
                                </Button>
                            )}
                            {step < screens.length - 1 ? (
                                <Button size='lg' onClick={handleNext}>
                                    {currentScreen.buttons?.next || "Next"}
                                </Button>
                            ) : (
                                <Button size='lg' onClick={handleSubmit}>
                                    {currentScreen.buttons?.submit || "Submit"}
                                </Button>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
