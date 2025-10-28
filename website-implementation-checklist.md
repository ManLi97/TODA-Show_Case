# 🎯 Website Multi-Tenant Implementation Checklist

**Project:** TODA Website Multi-Tenant Refactoring  
**Owner:** Website AI  
**Coordination:** PWA AI + Tomek  
**Approach:** Phased implementation with checkpoint approvals

---

## 📋 **HOW THIS WORKS**

### **Checkpoint-Based Development**

1. Complete phase tasks
2. Show results at checkpoint
3. Get approval before next phase
4. Iterate if needed

**NO "implement everything at once" - We review and approve each phase.**

### **Approval Requirements**

Each checkpoint needs:
- ✅ Demo or screenshots showing functionality
- ✅ Brief status update (what's done, any issues)
- ✅ Confirmation ready for next phase

**Checkpoint response time:** Same day or next day max

---

## 🚀 **PHASE 1: CONTENT EXTRACTION & MIGRATION**

**Goal:** Extract Dana's hard-coded content and migrate to database

**Estimated Effort:** 1-2 days  
**Actual Effort:** 1 day (+ schema audit iteration)  
**Status:** ✅ **COMPLETE** (2025-10-28)

### **Tasks:**

- [x] **1.1** Create content extraction script
  - Parse JSX components for all hard-coded content
  - Extract: Hero (title, subtitle, image URL)
  - Extract: About (title, text, image URL)
  - Extract: Footer (email, phone, address, social links)
  - Extract: Gallery (all image URLs with order)
  - Output as JSON or SQL INSERT statements

- [x] **1.2** Validate extracted content
  - Review extracted data for accuracy
  - Ensure no content missed
  - Verify image URLs are complete and accessible

- [x] **1.3** Prepare database inserts
  - Format as SQL INSERT for `website_content` table
  - Format as SQL INSERTs for `gallery_images` table
  - Include Dana's user_id: `da7a0001-0000-0000-0000-000000000001`
  - Set initial theme_id (we'll provide after Migration 005)

- [x] **1.4** Test insert locally
  - Insert into test Supabase project (if available)
  - OR provide SQL to PWA AI for validation

**Done Criteria:**
- ✅ All Dana content extracted (55 fields)
- ✅ SQL INSERT statements ready and executed
- ✅ No missing content confirmed

**Checkpoint 1 Deliverable:**
- ✅ Content extraction script (`multi-tenant/scripts/extract-dana-content-complete.js`)
- ✅ Extracted content (`multi-tenant/migrations/data/dana-content-complete.json`)
- ✅ Migration SQL executed successfully (`multi-tenant/migrations/data/dana-content-complete.sql`)

**Blocker Check:** None encountered

---

### **Phase 1 Completion Notes**

**What Was Delivered:**
- 55 fields extracted for `website_content` table (Option A approved)
- 4 `wannado_designs` rows with price tags (Budget Modal ready)
- 3 `testimonials` rows with ratings
- 6 `gallery_images` updated with categories (Price Modal ready)
- All critical connections validated (Budget Modal filtering, Price Modal categories)

**Key Takeaways:**
- Schema evolved during Phase 1: Started with 24 fields → Comprehensive audit identified 67 → Option A approved 55 fields
- Contact visibility toggles added (`show_phone = false` for Dana's preference)
- Wanna Do price tags critical for Budget Modal Step 3 filtering
- Gallery category names critical for Price Modal Step 3 style selection

**Challenges Encountered:**
- Initial extraction needed update after schema audit revealed missing fields (hero badges, gallery categories, Instagram videos, Wanna Dos with prices)
- Database insertion error (duplicate key) - resolved by deleting existing row
- Wannado highlight IDs needed manual UPDATE after main migration (by design)

**Important for Future Phases:**
- Dana's IDs: user_id = `da7a0001-0000-0000-0000-000000000001`, theme_id = `00000000-0000-0000-0000-000000000001`
- CTA buttons, calculator text, success messages remain hardcoded (per Option A)
- Opening hours remain hardcoded (per Tomek's request)
- All active files moved to `multi-tenant/` folder for organization
- Reference doc created: `multi-tenant/PHASE1_REFERENCE.md` (quick lookup for Phases 2-10)

---

## 🌐 **PHASE 2: DOMAIN ROUTING IMPLEMENTATION**

**Goal:** Implement domain → user_id lookup with Edge Function

**Estimated Effort:** 1 day  
**Actual Effort:** <1 day  
**Status:** ✅ **COMPLETE** (2025-10-28)

### **Tasks:**

- [x] **2.1** Create Netlify Edge Function
  - Function name: `inject-tenant-id.ts` (TypeScript)
  - Read domain from request: `new URL(request.url).hostname`
  - Query `domains` table for user_id
  - Inject into HTML: `window.__TENANT_USER_ID__ = "user-id"`
  - Handle 404 for unknown domains (injects null)
  - Localhost hardcoding for development

- [x] **2.2** Configure Edge Function deployment
  - Add to `netlify.toml`
  - Set to run on all requests (`/*`)
  - Test locally with Netlify CLI (via `npx netlify-cli dev`)

- [x] **2.3** Add fallback logic
  - If edge function fails, fall back to client-side lookup
  - Client reads `window.location.hostname`
  - Queries `domains` table directly
  - Created `tenantLookup.js` utility with `getTenantUserId()` function

- [x] **2.4** Test domain routing
  - Test with localhost → Dana's user_id injected ✅
  - Verify user_id injected correctly in browser console ✅
  - Edge function logs confirm functionality ✅

**Done Criteria:**
- ✅ Edge Function working locally
- ✅ Domain lookup functioning
- ✅ Fallback mechanism in place

**Checkpoint 2 Deliverable:**
- ✅ Edge Function code (`/netlify/edge-functions/inject-tenant-id.ts`)
- ✅ Client fallback utility (`/src/utils/tenantLookup.js`)
- ✅ Configuration files (`netlify.toml` updated)
- ✅ Comprehensive documentation (`multi-tenant/PHASE2_*.md`)
- ✅ Local testing verified by Tomek

**Blocker Check:** None encountered

---

### **Phase 2 Completion Notes**

**What Was Delivered:**
- Netlify Edge Function (`inject-tenant-id.ts`) with TypeScript/Deno runtime
- Client-side fallback utility (`tenantLookup.js`) with `getTenantUserId()` and `isDomainConfigured()` helpers
- Updated `netlify.toml` configuration for edge function deployment
- Comprehensive documentation suite (Implementation, Testing, Checkpoint guides)
- Localhost hardcoding for seamless local development

**Key Takeaways:**
- Edge functions use Deno runtime with URL imports (e.g., `https://esm.sh/...`)
- Environment variables accessed via `Netlify.env.get()` not `import.meta.env`
- `npx netlify-cli dev` works perfectly without global installation
- Edge function successfully injects `window.__TENANT_USER_ID__` before React app loads
- Fallback strategy ensures resilience if edge function fails

**Challenges Encountered:**
- Initial npm permission issue with global install → Solved with `npx netlify-cli`
- Multiple ports in use during dev server start → Vite auto-selected available port

**Important for Future Phases:**
- Phase 3 TenantProvider will read `window.__TENANT_USER_ID__` from Phase 2
- Edge function foundation ready for production use (just add domains to database)
- All documentation in `multi-tenant/PHASE2_*.md` for reference
- Test confirmed: Edge function logs + browser console verification successful

---

## 🎨 **PHASE 3: TENANT PROVIDER & CONTEXT**

**Goal:** Create global context for user_id, content, and theme

**Estimated Effort:** 1 day

### **Tasks:**

- [ ] **3.1** Create TenantProvider component
  - Context holds: userId, content, theme, gallery, loading, error
  - Read userId from `window.__TENANT_USER_ID__` or fallback
  - Load website_content from Supabase
  - Load gallery_images from Supabase
  - Load color_theme from Supabase (via selected_theme_id)

- [ ] **3.2** Create useTenant hook
  - Export hook for components to access tenant data
  - Include helper methods if needed

- [ ] **3.3** Apply theme colors
  - useEffect that injects CSS variables when theme loads
  - Map theme.primary_color → --color-primary
  - Map all color fields to CSS variables

- [ ] **3.4** Wrap App with TenantProvider
  - Update main App component or index
  - Add loading state UI
  - Add error state UI (domain not found)

- [ ] **3.5** Test context loading
  - Verify all data loads correctly
  - Test with Dana's user_id
  - Confirm CSS variables injected

**Done Criteria:**
- ✅ TenantProvider component complete
- ✅ Data loading from database
- ✅ CSS variables injecting

**Checkpoint 3 Deliverable:**
- TenantProvider code
- useTenant hook
- Demo showing data loading

**Blocker Check:** Any Supabase query issues?

---

## 🔧 **PHASE 4: COMPONENT REFACTORING (PART 1)**

**Goal:** Refactor Hero, About, Footer to use dynamic content

**Estimated Effort:** 1-2 days

### **Tasks:**

- [ ] **4.1** Refactor HeroSection
  - Import useTenant hook
  - Replace hard-coded title with `content.hero_title`
  - Replace hard-coded subtitle with `content.hero_subtitle`
  - Replace hard-coded image with `content.hero_image_url`
  - Test renders correctly with database content

- [ ] **4.2** Refactor AboutSection
  - Import useTenant hook
  - Replace hard-coded title with `content.about_title`
  - Replace hard-coded text with `content.about_text`
  - Replace hard-coded image with `content.about_image_url`
  - Test renders correctly

- [ ] **4.3** Refactor Footer
  - Import useTenant hook
  - Replace hard-coded email with `content.contact_email`
  - Replace hard-coded phone with `content.contact_phone`
  - Replace hard-coded address with `content.contact_address`
  - Replace hard-coded Instagram with `content.instagram_url`
  - Replace hard-coded Facebook with `content.facebook_url`
  - Test all links work

- [ ] **4.4** Visual regression testing
  - Compare refactored site to original
  - Ensure identical appearance
  - Fix any styling differences

**Done Criteria:**
- ✅ Hero, About, Footer using database content
- ✅ Visual parity with original site
- ✅ No console errors

**Checkpoint 4 Deliverable:**
- Refactored component code
- Screenshots comparing before/after
- Confirmation of visual parity

**Blocker Check:** Any content fields missing from schema?

---

## 🖼️ **PHASE 5: GALLERY REFACTORING**

**Goal:** Replace hard-coded gallery with database-driven gallery

**Estimated Effort:** 1 day

### **Tasks:**

- [ ] **5.1** Create useGallery hook (optional)
  - OR use gallery data from TenantProvider
  - Load images filtered by user_id
  - Filter where is_visible = true
  - Sort by display_order

- [ ] **5.2** Refactor GallerySection
  - Replace hard-coded image array with database query
  - Map over gallery data
  - Render images with captions (if exist)
  - Handle empty gallery gracefully

- [ ] **5.3** Test gallery loading
  - Verify correct images load
  - Verify correct order
  - Test with different numbers of images (1, 6, 9)

- [ ] **5.4** Performance check
  - Lazy loading working?
  - Images optimized?
  - Any performance degradation?

**Done Criteria:**
- ✅ Gallery loading from database
- ✅ Respects display_order and is_visible
- ✅ Performance acceptable

**Checkpoint 5 Deliverable:**
- Refactored GallerySection code
- Screenshots of working gallery
- Performance metrics (if concerns)

**Blocker Check:** Any gallery display issues?

---

## 🎨 **PHASE 6: COLOR SYSTEM REFACTORING**

**Goal:** Replace Tailwind utilities with CSS variables

**Estimated Effort:** 1-2 days (MOST COMPLEX PHASE)

### **Tasks:**

- [ ] **6.1** Create CSS variable utility classes
  - Define utilities that reference CSS variables
  - Example: `.bg-primary { background-color: var(--color-primary); }`
  - Create full set matching current Tailwind classes
  - Add to global CSS file

- [ ] **6.2** Update components to use variable-based classes
  - Replace `bg-accent-purple` with `bg-primary`
  - Replace `text-cta` with `text-cta`
  - Update all color utility classes across components
  - **This is the most time-consuming task**

- [ ] **6.3** Test theme injection
  - Verify CSS variables are being set
  - Verify colors apply correctly
  - Test with different themes (if multiple available)

- [ ] **6.4** Visual regression testing
  - Compare with original colors
  - Ensure Dana's current theme looks identical
  - Fix any color mismatches

**Done Criteria:**
- ✅ All components using CSS variable utilities
- ✅ Theme colors applying correctly
- ✅ Visual parity maintained

**Checkpoint 6 Deliverable:**
- CSS variable utility classes
- Updated components (sample or all)
- Screenshots showing theme working

**Blocker Check:** Any components that can't use CSS variables?

---

## 📝 **PHASE 7: FORM UPDATES**

**Goal:** Add user_id to appointment and request submissions

**Estimated Effort:** 2-4 hours

### **Tasks:**

- [ ] **7.1** Update appointment submission
  - Modify `submitBookingToSupabase()` in api.js
  - Add parameter: `userId`
  - Include in appointmentData: `user_id: userId`
  - Pass userId from component using useTenant hook

- [ ] **7.2** Update price request submission
  - Locate price request submission code
  - Add user_id to INSERT data
  - Pass userId from component

- [ ] **7.3** Update budget request submission (if exists)
  - Locate budget request submission code
  - Add user_id to INSERT data
  - Pass userId from component

- [ ] **7.4** Test form submissions
  - Submit test appointment
  - Verify user_id is in database
  - Verify email field is captured (for auto-conversion)
  - Test from different domains (if possible)

**Done Criteria:**
- ✅ All forms include user_id
- ✅ Email field captured in appointments
- ✅ Test submissions successful

**Checkpoint 7 Deliverable:**
- Updated form submission code
- Test appointment record showing user_id
- Confirmation email field working

**Blocker Check:** Any form submission issues?

---

## 🧪 **PHASE 8: TESTING & VALIDATION**

**Goal:** Comprehensive testing before Dana migration

**Estimated Effort:** 1-2 days

### **Tasks:**

- [ ] **8.1** Functional testing
  - Test all pages load correctly
  - Test all forms submit correctly
  - Test navigation works
  - Test responsive design intact

- [ ] **8.2** Multi-tenant testing
  - Test with Dana's user_id
  - Test with Mike's user_id (if test data exists)
  - Verify data isolation (Dana sees only her content)

- [ ] **8.3** Cross-browser testing
  - Test Chrome, Firefox, Safari
  - Test mobile browsers
  - Fix any compatibility issues

- [ ] **8.4** Performance testing
  - Lighthouse audit
  - Compare with baseline (original site)
  - Address any significant regressions

- [ ] **8.5** Edge case testing
  - Unknown domain (404 handling)
  - Missing content (graceful fallback)
  - Slow network (loading states)

**Done Criteria:**
- ✅ All tests passing
- ✅ No critical bugs
- ✅ Performance acceptable

**Checkpoint 8 Deliverable:**
- Test results summary
- List of any minor issues (non-blocking)
- Lighthouse scores

**Blocker Check:** Any critical bugs found?

---

## 🚀 **PHASE 9: STAGING DEPLOYMENT**

**Goal:** Deploy to staging environment for final validation

**Estimated Effort:** 1 day

### **Tasks:**

- [ ] **9.1** Deploy to Netlify staging
  - Create staging branch
  - Deploy via Netlify
  - Configure staging domain

- [ ] **9.2** Configure staging DNS
  - Add `staging.toda.ink` or similar
  - Test domain routing on staging

- [ ] **9.3** Staging validation
  - Full smoke test on staging
  - Test with real Supabase data
  - Verify everything works in production-like environment

- [ ] **9.4** Stakeholder review
  - Tomek reviews staging site
  - PWA AI validates integration points
  - Address any feedback

**Done Criteria:**
- ✅ Staging site live
- ✅ All functionality working
- ✅ Approved by stakeholders

**Checkpoint 9 Deliverable:**
- Staging URL
- Deployment summary
- Sign-off from stakeholders

**Blocker Check:** Any deployment issues?

---

## 🎯 **PHASE 10: DANA MIGRATION (PRODUCTION)**

**Goal:** Migrate Dana's site to multi-tenant with zero downtime

**Estimated Effort:** 1 day

### **Tasks:**

- [ ] **10.1** Pre-migration checklist
  - Backup Dana's current site
  - Prepare rollback plan
  - Schedule maintenance window (if needed)
  - Alert Tomek of migration timing

- [ ] **10.2** Deploy multi-tenant code
  - Merge to main branch
  - Deploy to production
  - Monitor for errors

- [ ] **10.3** Add dana.toda.ink subdomain
  - Configure DNS
  - Test subdomain loads correctly
  - Verify content from database

- [ ] **10.4** Verify www.dana-ink.com
  - Test custom domain still works
  - Verify domain routing correct
  - Check all pages functional

- [ ] **10.5** Monitor & validate
  - Monitor for 24-48 hours
  - Check error logs
  - Verify no performance issues
  - Test appointments/forms still working

- [ ] **10.6** Post-migration cleanup
  - Remove hard-coded content from codebase
  - Update documentation
  - Archive old code

**Done Criteria:**
- ✅ Dana's site working on both domains
- ✅ Zero downtime achieved
- ✅ No critical issues in 48 hours

**Checkpoint 10 Deliverable:**
- Production deployment confirmation
- Both domains working (proof)
- 48-hour monitoring report

**Blocker Check:** Any production issues?

---

## 📊 **PROGRESS TRACKING**

### **Phase Status:**

| Phase | Status | Started | Completed | Blocker? |
|-------|--------|---------|-----------|----------|
| 1. Content Extraction | ✅ Complete | 2025-10-28 | 2025-10-28 | None |
| 2. Domain Routing | ✅ Complete | 2025-10-28 | 2025-10-28 | None |
| 3. Tenant Provider | ⏸️ Not Started | - | - | - |
| 4. Component Refactor (Part 1) | ⏸️ Not Started | - | - | - |
| 5. Gallery Refactor | ⏸️ Not Started | - | - | - |
| 6. Color System | ⏸️ Not Started | - | - | - |
| 7. Form Updates | ⏸️ Not Started | - | - | - |
| 8. Testing | ⏸️ Not Started | - | - | - |
| 9. Staging Deploy | ⏸️ Not Started | - | - | - |
| 10. Production Migration | ⏸️ Not Started | - | - | - |

**Status Legend:**
- ⏸️ Not Started
- 🔄 In Progress
- ⏳ Awaiting Approval
- ✅ Approved & Complete
- ⚠️ Blocked

### **Current Phase:** Phase 3 - Tenant Provider & Context (Ready to start)

---

## 🤝 **COORDINATION POINTS**

### **Before Starting Each Phase:**
- Review phase tasks
- Confirm understanding
- Ask clarifying questions if needed

### **At Each Checkpoint:**
- Complete all phase tasks
- Provide deliverables listed
- Wait for approval before next phase

### **If Blocked:**
- Flag blocker immediately
- Provide context and attempted solutions
- Wait for guidance before proceeding

### **Communication:**
- All updates through Tomek
- Response expected within 24 hours
- Emergency blockers: flag urgently

---

## 📝 **NOTES & REMINDERS**

### **Critical Success Factors:**

1. **Zero downtime for Dana** - Top priority
2. **Visual parity** - Site must look identical after refactoring
3. **Data isolation** - Multi-tenant must be secure
4. **Performance** - No significant regressions

### **Resources Available:**

- PWA AI for technical questions
- Tomek for business decisions
- Coordination spec document for reference
- Your initial response with technical details

### **Flexibility:**

- If you discover better approaches during implementation, propose them
- If tasks take longer than estimated, communicate early
- If you need additional information, ask immediately

---

**End of Checklist**  
**Ready to begin Phase 1 upon approval**

