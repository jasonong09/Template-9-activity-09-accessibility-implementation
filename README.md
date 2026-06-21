# Activity 09 — Accessibility Implementation

> **🛠️ Stack for this lesson** — Expo SDK 54 / React Native 0.79 · runs in Expo Go on a real phone.
> 📥 Template: [/learn/m1/template/activity-09-accessibility-implementation](/learn/m1/template/activity-09-accessibility-implementation)

A photo gallery that *works* but is invisible to screen readers, fragile on small touch targets, and silent when state changes. Your job: make it usable for someone navigating with VoiceOver / TalkBack only. The screens, the dataset, the contrast helper, and a non-accessible `PhotoCard` (kept for comparison) are wired up. You'll fill in four "Accessible*" components.

**Time:** ~90 minutes · **Concept:** Concept 09 — Mobile Accessibility

---

## What You'll Build

| # | TODO | File |
|---|------|------|
| 1 | Make `AccessiblePhotoCard` describe each photo to a screen reader, expose its selected state, and announce deletes | `components/AccessiblePhotoCard.js` |
| 2 | Make `AccessibleIconButton` announce its purpose, expose disabled state, and meet 44×44 minimum touch | `components/AccessibleIconButton.js` |
| 3 | Make `AccessibleAlbumForm` connect labels to inputs, announce validation errors, and confirm success | `components/AccessibleAlbumForm.js` |
| 4 | Make `AccessibleStatus` announce loading / success / error transitions with the right urgency | `components/AccessibleStatus.js` |

After all four are done, swap `PhotoCard` for `AccessiblePhotoCard` in `screens/GalleryScreen.js`.

## Run It

```bash
npm install --legacy-peer-deps
npx expo start
```

Scan the QR code with **Expo Go** on a phone that's on the same Wi-Fi as your computer. Then:
- **iOS:** Settings → Accessibility → VoiceOver → On.
- **Android:** Settings → Accessibility → TalkBack → On.

## Verify

Your activity is done when, on a real device with VoiceOver/TalkBack enabled:

- [ ] Swiping right through the gallery announces each photo with its date (and album, if present), not "Image" or silence.
- [ ] When a photo is selected, the screen reader says "selected".
- [ ] The delete button announces *which* photo it will delete, not just "Button".
- [ ] After deleting, the screen reader announces the deletion as a separate message.
- [ ] In the Create Album form, focusing each field announces its label and whether it's required.
- [ ] Submitting the form empty announces the error within ~1 second; focus moves back to the album-name field.
- [ ] Loading announces "Loading…", success uses polite priority, errors use assertive priority (interrupt).

## Stretch

Pick one and write what you tried in your reflection:
- Add a high-contrast theme toggle (text `#000` on `#FFF`, accent `#00C`) and use the `ContrastChecker` utility to verify.
- Read `AccessibilityInfo.isReduceMotionEnabled()` on mount and skip animations if it's true.
- Add an `accessibilityActions` `delete` action so VoiceOver users can delete a photo with the rotor.

## 🪞 Reflect on Your Work

Answer in 2-3 sentences each, in this README under your TODO commits. Your tutor reads these as part of grading.

1. **What did you learn that you didn't know before?** Name the most surprising thing — a bug you hit, a syntax quirk, a way the simulator and real device differ.
2. **How did you collaborate with AI?** If you used Claude / ChatGPT / Cursor / Copilot, what part of the work did *you* contribute — the prompt, the verification, the design decision, the bug-fix? If you didn't use AI, what was the hardest thing to figure out alone?
3. **How do you know your code works?** Describe one specific thing you did to confirm — a test you ran, a screenshot you took, a behavior you watched on the device.

> AI is a great collaborator. Owning your thinking, verifying the output, and explaining your design choices is what *learning* looks like in this course.

## Submit

When the Verify checklist is green, head to **[/learn/m1/certification](/learn/m1/certification)** and submit your activity link. Include a 30-second screen recording with VoiceOver / TalkBack audio enabled, demonstrating navigation through the gallery and create-album form.

<!-- claude-template-fix: readme-v3 -->
