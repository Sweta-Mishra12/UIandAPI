# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\dashboard.spec.ts >> Validate dashboard navigation
- Location: tests\ui\dashboard.spec.ts:6:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('title')
Expected substring: "OrangeHRM"
Received string:    ""
Timeout: 10000ms

Call log:
  - Expect "toContainText" with timeout 10000ms
  - waiting for locator('title')
    22 × locator resolved to <title>OrangeHRM</title>
       - unexpected value ""

```

```yaml
- complementary:
  - navigation "Sidepanel":
    - link "client brand banner":
      - /url: https://www.orangehrm.com/
      - img "client brand banner"
    - textbox "Search"
    - button ""
    - separator
    - list:
      - listitem:
        - link "Admin":
          - /url: /web/admin/viewAdminModule
      - listitem:
        - link "PIM":
          - /url: /web/pim/viewPimModule
      - listitem:
        - link "Leave":
          - /url: /web/leave/viewLeaveModule
      - listitem:
        - link "Time":
          - /url: /web/time/viewTimeModule
      - listitem:
        - link "Recruitment":
          - /url: /web/recruitment/viewRecruitmentModule
      - listitem:
        - link "My Info":
          - /url: /web/pim/viewMyDetails
      - listitem:
        - link "Performance":
          - /url: /web/performance/viewPerformanceModule
      - listitem:
        - link "Dashboard":
          - /url: /web/dashboard/index
      - listitem:
        - link "Directory":
          - /url: /web/directory/viewDirectory
      - listitem:
        - link "Maintenance":
          - /url: /web/maintenance/viewMaintenanceModule
      - listitem:
        - link "Claim":
          - /url: /web/claim/viewClaimModule
          - img
          - text: Claim
      - listitem:
        - link "Buzz":
          - /url: /web/buzz/viewBuzz
- banner:
  - heading "Dashboard" [level=6]
  - link "Upgrade":
    - /url: https://orangehrm.com/open-source/upgrade-to-advanced
    - button "Upgrade"
  - list:
    - listitem:
      - img "profile picture"
      - paragraph: Christine Collins
      - text: 
  - navigation "Topbar Menu":
    - list:
      - button ""
- text: 
- paragraph: Time at Work
- separator
- img "profile picture"
- paragraph: Punched In
- paragraph: "Punched In: Today at 12:17 PM (GMT 8)"
- text: 0h 30m Today
- button ""
- separator
- paragraph: This Week
- paragraph: May 25 - May 31
- text: 
- paragraph: 0h 15m
- text: 
- paragraph: My Actions
- separator
- button
- paragraph: (1) Pending Self Review
- button
- paragraph: (1) Candidate to Interview
- text: 
- paragraph: Quick Launch
- separator
- button "Assign Leave"
- paragraph: Assign Leave
- button "Leave List"
- paragraph: Leave List
- button "Timesheets"
- paragraph: Timesheets
- button "Apply Leave"
- paragraph: Apply Leave
- button "My Leave"
- paragraph: My Leave
- button "My Timesheet"
- paragraph: My Timesheet
- text: 
- paragraph: Buzz Latest Posts
- separator
- img "profile picture"
- paragraph: Christine Benjamin Collins
- paragraph: 2020-08-10 09:08 AM
- separator
- paragraph: "Hi All; Linda has been blessed with a baby boy! Linda: With love, we welcome your dear new baby to this world. Congratulations!"
- img "profile picture"
- paragraph: Sania Shaheen
- paragraph: 2020-08-10 09:08 AM
- separator
- paragraph: "World Championship: What makes the perfect snooker player? Mark Selby: Robertson has one of the best techniques in the game. It is very, very straight and he fully commits to every single shot he plays. John Higgins: Every shot is repetitive. He always keeps the same technique and cues through the ball bang straight. Barry Hawkins: Robertson is textbook with his grip and has a ramrod solid cue action, delivering it in a straight line. Honourable mentions: Shaun Murphy, Ding Junhui, Jack Lisowski."
- img "profile picture"
- paragraph: Rebecca Harmony
- paragraph: 2020-08-10 09:04 AM
- separator
- paragraph: Throwback Thursdays!!
- img
- img "profile picture"
- paragraph: Russel Hamilton
- paragraph: 2020-08-10 09:03 AM
- separator
- paragraph: Live SIMPLY Dream BIG Be GREATFULL Give LOVE Laugh LOT.......
- paragraph: Employees on Leave Today
- text: 
- separator
- img "No Content"
- paragraph: No Employees are on Leave Today
- text: 
- paragraph: Employee Distribution by Sub Unit
- separator
- list:
  - listitem: Client Services
  - listitem: Engineering
  - listitem: Human Resources
  - listitem: Administration
  - listitem: Unassigned
- text: 
- paragraph: Employee Distribution by Location
- separator
- list:
  - listitem: Texas R&D
  - listitem: New York Sales Office
  - listitem: Unassigned
- paragraph: OrangeHRM OS 5.8
- paragraph:
  - text: © 2005 - 2026
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { LoginPage } from '../../src/pages/LoginPage';
  3  | import { DashboardPage } from '../../src/pages/DashBoardPage';
  4  | 
  5  | 
  6  | test('Validate dashboard navigation', async ({ page }) => {
  7  | 
  8  |   const loginPage = new LoginPage(page);
  9  |   const dashboardPage = new DashboardPage(page);
  10 | 
  11 |   await loginPage.navigate('auth/login');
  12 | 
  13 |   await loginPage.login(
  14 |     'Admin',
  15 |     'admin123'
  16 |   );
  17 | 
  18 |   await expect(
  19 |     page.locator(dashboardPage.dashboardTitle)
> 20 |   ).toContainText('OrangeHRM');
     |     ^ Error: expect(locator).toContainText(expected) failed
  21 | });
```