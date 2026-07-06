/**
 * Aura Calendar - Core Application Logic
 * Year Focus: 2026 and 2027
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- HOLIDAYS DATABASE ---
    const HOLIDAYS = {
        '2026-01-23': 'BASANTA PANCHAMI',
        '2026-01-26': 'REPUBLIC DAY',
        '2026-02-15': 'MAHA SHIVRATRI',
        '2026-03-04': 'HOLI',
        '2026-03-21': 'ID-UL-FITRE',
        '2026-03-27': 'RAM NAVAMI',
        '2026-04-01': 'UTKAL DIVAS',
        '2026-04-03': 'GOOD FRIDAY',
        '2026-04-14': 'MAHA VISHUBHA SANKRANTI',
        '2026-05-27': 'ID-UL-JUHA',
        '2026-06-14': 'PAHILI RAJA',
        '2026-06-15': 'RAJA SANKRANTI',
        '2026-06-26': 'MUHARRAM',
        '2026-07-16': 'RATH YATRA',
        '2026-08-15': 'INDEPENDENCE DAY',
        '2026-08-26': 'BIRTHDAY OF PROPHET MOHAMMAD',
        '2026-09-04': 'JANMASHTAMI',
        '2026-09-14': 'GANESH PUJA & NUAKHAI',
        '2026-09-15': 'GANESH PUJA & NUAKHAI',
        '2026-10-02': 'GANDHI JAYANTI',
        '2026-10-17': 'DURGA PUJA – KUMAR PURNIMA',
        '2026-10-18': 'DURGA PUJA – KUMAR PURNIMA',
        '2026-10-19': 'DURGA PUJA – KUMAR PURNIMA',
        '2026-10-20': 'DURGA PUJA – KUMAR PURNIMA',
        '2026-10-21': 'DURGA PUJA – KUMAR PURNIMA',
        '2026-10-22': 'DURGA PUJA – KUMAR PURNIMA',
        '2026-10-23': 'DURGA PUJA – KUMAR PURNIMA',
        '2026-10-24': 'DURGA PUJA – KUMAR PURNIMA',
        '2026-10-25': 'DURGA PUJA – KUMAR PURNIMA',
        '2026-11-07': 'KALIPUJA',
        '2026-11-08': 'DIWALI',
        '2026-11-19': 'SEMESTER BREAK',
        '2026-11-20': 'SEMESTER BREAK',
        '2026-11-21': 'SEMESTER BREAK',
        '2026-11-22': 'SEMESTER BREAK',
        '2026-11-23': 'SEMESTER BREAK',
        '2026-11-24': 'SEMESTER BREAK / KARTIKA PURNIMA / GURU NANAK’S BIRTHDAY',
        '2026-11-25': 'SEMESTER BREAK',
        '2026-11-26': 'SEMESTER BREAK',
        '2026-11-27': 'SEMESTER BREAK',
        '2026-11-28': 'SEMESTER BREAK',
        '2026-11-29': 'SEMESTER BREAK',
        '2026-11-30': 'SEMESTER BREAK',
        '2026-12-25': 'CHRISTMAS'
    };

    // --- STATE MANAGEMENT ---
    const state = {
        currentYear: 2026,
        selectedDate: '2026-07-01', // Defaulting to today's date from metadata
        events: {}, // Structure: { 'YYYY-MM-DD': [{ id, title, time, category, notes }] }
        theme: 'newsprint', // Default to newsprint
        realToday: '2026-07-01',
        sem5WorkingDays: [],
        sem6WorkingDays: [],
        searchQuery: '',
        filterCategory: 'all'
    };

    // Helper to identify exam periods (Mid-Sem, End-Sem and Lab-Exam)
    function getExamType(dateStr) {
        // Mid Sem Exam Dates: Sept 7-12, 2026 and Feb 1-6, 2027
        if ((dateStr >= '2026-09-07' && dateStr <= '2026-09-12') || 
            (dateStr >= '2027-02-01' && dateStr <= '2027-02-06')) {
            return 'mid-sem';
        }
        // Internal Lab Exam Dates: Nov 2-6, 2026
        if (dateStr >= '2026-11-02' && dateStr <= '2026-11-06') {
            return 'lab-exam';
        }
        // Internal B Exam Dates: March 22-26, 2027
        if (dateStr >= '2027-03-22' && dateStr <= '2027-03-26') {
            return 'lab-exam';
        }
        // End Sem Exam Dates: Nov 9-18, 2026 and April 3-12, 2027 (Updated from sheet)
        if ((dateStr >= '2026-11-09' && dateStr <= '2026-11-18') || 
            (dateStr >= '2027-04-03' && dateStr <= '2027-04-12')) {
            return 'end-sem';
        }
        return null;
    }

    // Helper to identify public holidays (including range-based ones)
    function checkIsHoliday(dateStr) {
        if (HOLIDAYS[dateStr]) {
            return HOLIDAYS[dateStr];
        }
        // March 29, 2027 to April 2, 2027 is a spring holiday (inclusive)
        if (dateStr >= '2027-03-29' && dateStr <= '2027-04-02') {
            return 'SPRING VACATION';
        }
        // April 13, 2027 to April 29, 2027 is a post-exam holiday (inclusive)
        if (dateStr >= '2027-04-13' && dateStr <= '2027-04-29') {
            return 'POST-EXAM BREAK';
        }
        // April 30, 2027 to June 30, 2027 is a summer holiday (inclusive)
        if (dateStr >= '2027-04-30' && dateStr <= '2027-06-30') {
            return 'SUMMER VACATION';
        }
        return null;
    }

    // --- HOVER TOOLTIP LOGIC ---
    function showTooltip(e, dateStr) {
        const tooltip = document.getElementById('calendar-tooltip');
        if (!tooltip) return;
        
        const dateObj = new Date(dateStr + 'T00:00:00');
        const formattedDate = dateObj.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
        
        let html = `<div class="tooltip-header">${formattedDate}</div>`;
        html += `<div class="tooltip-content">`;
        
        let hasContent = false;
        
        // 1. Check if past date
        if (dateStr < state.realToday) {
            html += `<div class="tooltip-item past-label"><i class="fa-solid fa-clock-rotate-left"></i> Past Date</div>`;
            hasContent = true;
        } else {
            // 2. Check if Weekend (only if not past)
            const dayOfWeek = dateObj.getDay();
            if (dayOfWeek === 0 || dayOfWeek === 6) {
                html += `<div class="tooltip-item"><i class="fa-solid fa-mug-hot"></i> Weekend</div>`;
                hasContent = true;
            }
            // 3. Check if Public Holiday
            const holidayName = checkIsHoliday(dateStr);
            if (holidayName) {
                html += `<div class="tooltip-item holiday">Public Holiday: ${holidayName}</div>`;
                hasContent = true;
            }
        }
        
        // 4. Check events
        const dayEvents = state.events[dateStr] || [];
        dayEvents.forEach(ev => {
            const isAcad = ev.id && ev.id.startsWith('acad-');
            if (isAcad) {
                html += `<div class="tooltip-item academic">${ev.title}</div>`;
            } else {
                html += `<div class="tooltip-item"><span class="day-dot ${ev.category}"></span> ${ev.title} (${ev.time})</div>`;
            }
            hasContent = true;
        });
        
        if (!hasContent) {
            html += `<div class="tooltip-item"><i class="fa-regular fa-calendar"></i> No scheduled events</div>`;
        }
        
        html += `</div>`;
        
        tooltip.innerHTML = html;
        tooltip.style.opacity = '1';
        tooltip.style.transform = 'translateY(0)';
        
        positionTooltip(e);
    }
    
    function positionTooltip(e) {
        const tooltip = document.getElementById('calendar-tooltip');
        if (!tooltip) return;
        
        const offsetX = 14;
        const offsetY = 14;
        
        let x = e.pageX + offsetX;
        let y = e.pageY + offsetY;
        
        const tooltipRect = tooltip.getBoundingClientRect();
        if (x + tooltipRect.width > window.innerWidth + window.scrollX) {
            x = e.pageX - tooltipRect.width - offsetX;
        }
        if (y + tooltipRect.height > window.innerHeight + window.scrollY) {
            y = e.pageY - tooltipRect.height - offsetY;
        }
        
        tooltip.style.left = `${x}px`;
        tooltip.style.top = `${y}px`;
    }
    
    function hideTooltip() {
        const tooltip = document.getElementById('calendar-tooltip');
        if (!tooltip) return;
        tooltip.style.opacity = '0';
        tooltip.style.transform = 'translateY(5px)';
    }



    // --- ACADEMIC SCHEDULE DATABASE ---
    const ACADEMIC_EVENTS = [
        // Autumn Semester 2026 (3rd Year, School of Engineering)
        { start: '2026-07-08', end: '2026-07-08', title: 'Reporting / Registration / Induction / Sharing of Academic Vision', category: 'work', time: '09:00' },
        { start: '2026-07-09', end: '2026-09-03', title: 'Pre-Mid Semester Session', category: 'work', time: '09:00' },
        { start: '2026-09-07', end: '2026-09-12', title: 'Mid-Semester Examination', category: 'urgent', time: '10:00' },
        { start: '2026-09-16', end: '2026-10-30', title: 'Post-Mid Semester Session', category: 'work', time: '09:00' },
        { start: '2026-11-02', end: '2026-11-06', title: 'Internal Lab Examination', category: 'urgent', time: '10:00' },
        { start: '2026-11-07', end: '2026-11-07', title: 'Post-Mid Semester Session (Contd.)', category: 'work', time: '09:00' },
        { start: '2026-11-09', end: '2026-11-18', title: 'End-Semester Examination', category: 'urgent', time: '10:00' },
        { start: '2026-12-01', end: '2026-12-01', title: 'Starting of the Spring Semester', category: 'work', time: '09:00' },
        
        // Spring Semester 2026-27 (3rd Year, School of Engineering)
        { start: '2026-12-01', end: '2026-12-02', title: 'Reporting / Registration / Induction (Spring)', category: 'work', time: '09:00' },
        { start: '2026-12-03', end: '2027-01-30', title: 'Pre-Mid Semester Session (Spring)', category: 'work', time: '09:00' },
        { start: '2027-02-01', end: '2027-02-06', title: 'Mid-Semester Examination (Spring)', category: 'urgent', time: '10:00' },
        { start: '2027-02-08', end: '2027-03-19', title: 'Post-Mid Semester Session (Spring)', category: 'work', time: '09:00' },
        { start: '2027-03-22', end: '2027-03-26', title: 'Internal B Examination', category: 'urgent', time: '10:00' },
        { start: '2027-04-03', end: '2027-04-12', title: 'End-Semester Examination (Spring)', category: 'urgent', time: '10:00' }
    ];

    // Helper to populate range-based events
    function populateAcademicEvents() {
        ACADEMIC_EVENTS.forEach(eventRange => {
            let current = new Date(eventRange.start + 'T00:00:00');
            const end = new Date(eventRange.end + 'T00:00:00');
            
            while (current <= end) {
                const dateStr = formatDateString(current.getFullYear(), current.getMonth(), current.getDate());
                
                if (!state.events[dateStr]) {
                    state.events[dateStr] = [];
                }
                
                // Avoid duplicates
                const exists = state.events[dateStr].some(ev => ev.title === eventRange.title);
                if (!exists) {
                    state.events[dateStr].push({
                        id: 'acad-' + eventRange.title.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase() + '-' + dateStr,
                        title: eventRange.title,
                        time: eventRange.time,
                        category: eventRange.category,
                        notes: 'Academic Calendar Schedule'
                    });
                    // Sort events by time
                    state.events[dateStr].sort((a, b) => a.time.localeCompare(b.time));
                }
                
                current.setDate(current.getDate() + 1);
            }
        });
    }

    // Helper to check if a date is within 2 weeks (14 days) prior to any exam period
    function isWithinTwoWeeksOfExam(dateStr) {
        const date = new Date(dateStr + 'T00:00:00');
        for (let i = 1; i <= 14; i++) {
            const checkDate = new Date(date);
            checkDate.setDate(checkDate.getDate() + i);
            const checkStr = formatDateString(checkDate.getFullYear(), checkDate.getMonth(), checkDate.getDate());
            if (getExamType(checkStr)) {
                return true;
            }
        }
        return false;
    }

    // Helper to populate GRE study plan events mapped dynamically to study-safe days
    function populateGREStudyEvents() {
        const greTasks = [
            // Week 1: July 13 - 19, 2026
            { title: 'GRE: ETS OG Ch 1 (About the GRE)', notes: 'Read the official test overview, format, and scoring guidelines.' },
            { title: 'GRE: ETS OG Ch 5 (Quant Overview)', notes: 'Understand GRE Quant question types, calculator usage, and math conventions.' },
            { title: 'GRE: Manhattan 5 lb. Ch 2 (Diagnostic Part 1)', notes: 'Complete Questions 1-20 of the Math Diagnostic Test. Analyze your score.' },
            { title: 'GRE: Manhattan 5 lb. Ch 2 (Diagnostic Part 2)', notes: 'Complete Questions 21-40 of the Math Diagnostic Test. Identify target weak areas.' },
            { title: 'GRE: Manhattan 5 lb. Ch 7 (Arithmetic)', notes: 'Complete practice problems. Focus on fractions, order of operations, and decimals.' },
            { title: 'GRE: Manhattan 5 lb. Ch 11 (Fractions & Decimals)', notes: 'Solve fraction word problems. Build speed and mental math accuracy.' },
            { title: 'GRE: Week 1 Mistakes & Error Log Review', notes: 'Log all wrong answers from Ch 2, 7, and 11. Re-solve them from scratch.' },

            // Week 2: July 20 - 26, 2026
            { title: 'GRE: ETS OG Ch 7 Math Review (Arithmetic)', notes: 'Read the official review pages for Arithmetic. Note the core conventions.' },
            { title: 'GRE: Manhattan 5 lb. Ch 12 (Percents Q1-20)', notes: 'Solve percent change, percent of a percent, and percentage word problems.' },
            { title: 'GRE: Manhattan 5 lb. Ch 12 (Percents Q21-40)', notes: 'Complete the rest of Ch 12. Focus on compound interest and rate-based percents.' },
            { title: 'GRE: Manhattan 5 lb. Ch 13 (Divisibility Q1-20)', notes: 'Solve factors, multiples, and prime factorization problems.' },
            { title: 'GRE: Manhattan 5 lb. Ch 13 (Divisibility Q21-40)', notes: 'Focus on remainder rules, consecutive integers, and divisibility patterns.' },
            { title: 'GRE: Manhattan Appendix B (Arithmetic Drills)', notes: 'Complete 100 math drills to build arithmetic speed.' },
            { title: 'GRE: Week 2 Mistakes & Error Log Review', notes: 'Log all wrong answers from Ch 12 and 13. Revise divisor properties.' },

            // Week 3: July 27 - Aug 2, 2026
            { title: 'GRE: ETS OG Ch 7 Math Review (Algebra)', notes: 'Read the official algebra review pages. Focus on simplifying expressions.' },
            { title: 'GRE: Manhattan 5 lb. Ch 8 (Algebra Q1-25)', notes: 'Solve basic linear and quadratic equations. Drill algebraic simplification.' },
            { title: 'GRE: Manhattan 5 lb. Ch 8 (Algebra Q26-50)', notes: 'Complete quadratic factoring, simultaneous equations, and algebraic fractions.' },
            { title: 'GRE: Manhattan 5 lb. Ch 9 (Inequalities Q1-20)', notes: 'Solve linear inequalities. Keep track of negative sign multiplication rules.' },
            { title: 'GRE: Manhattan 5 lb. Ch 9 (Inequalities Q21-40)', notes: 'Focus on absolute value equations, coordinate inequality regions, and absolute inequalities.' },
            { title: 'GRE: Algebra mixed practice drills', notes: 'Review algebra formulas and practice simultaneous linear systems.' },
            { title: 'GRE: Week 3 Mistakes & Error Log Review', notes: 'Revise absolute value inequality tricks and quadratic solutions.' },

            // Week 4: Aug 3 - 9, 2026
            { title: 'GRE: Manhattan 5 lb. Ch 14 (Exponents & Roots Q1-25)', notes: 'Practice exponent rules, fractional exponents, and simplifying nested radicals.' },
            { title: 'GRE: Manhattan 5 lb. Ch 14 (Exponents & Roots Q26-50)', notes: 'Drill bases comparison, negative exponents, and radical equations.' },
            { title: 'GRE: Manhattan 5 lb. Ch 15 (Number Properties Q1-20)', notes: 'Solve even/odd patterns, positive/negative integers, and prime properties.' },
            { title: 'GRE: Manhattan 5 lb. Ch 15 (Number Properties Q21-40)', notes: 'Drill units digits patterns, factorials, and consecutive integer products.' },
            { title: 'GRE: ETS OG Ch 6 (Quant Practice - Discrete)', notes: 'Solve official discrete quant questions to apply algebra and arithmetic rules.' },
            { title: 'GRE: Advanced Number Properties Practice', notes: 'Solve hardest number property questions from online resources.' },
            { title: 'GRE: Week 4 Mistakes & Error Log Review', notes: 'Log errors in exponent bases and prime factor questions.' },

            // Week 5: Aug 10 - 16, 2026
            { title: 'GRE: Manhattan 5 lb. Ch 10 (Functions & Sequences Q1-20)', notes: 'Solve defined functions, nested functions, and linear sequences.' },
            { title: 'GRE: Manhattan 5 lb. Ch 10 (Functions & Sequences Q21-40)', notes: 'Practice recursive sequences, arithmetic progressions, and limits.' },
            { title: 'GRE: ETS OG Ch 5 (Quantitative Reasoning Practice)', notes: 'Practice official Quantitative Comparison (QC) questions.' },
            { title: 'GRE: Functions and Sequences drills', notes: 'Drill sequence summation formulas and nested function mapping.' },
            { title: 'GRE: Formula Cheat-Sheet Review', notes: 'Consolidate all arithmetic, algebra, and number properties formulas.' },
            { title: 'GRE: Diagnostic review of past errors', notes: 'Re-solve all logged errors from Weeks 1-4. Target 100% accuracy.' },
            { title: 'GRE: Week 5 Mistakes & Error Log Review', notes: 'Document any recurring errors in functions and sequences.' },

            // Week 6: Aug 17 - 23, 2026
            { title: 'GRE: Manhattan 5 lb. Ch 16 (Word Problems Q1-25)', notes: 'Translate English scenarios into algebraic equations. Solve age and translation problems.' },
            { title: 'GRE: Manhattan 5 lb. Ch 16 (Word Problems Q26-50)', notes: 'Solve profit/loss, tax, discounts, and weighted cost problems.' },
            { title: 'GRE: Manhattan 5 lb. Ch 20 (Ratios Q1-20)', notes: 'Solve part-to-part, part-to-whole, and combined ratio problems.' },
            { title: 'GRE: Manhattan 5 lb. Ch 20 (Ratios Q21-40)', notes: 'Solve dynamic ratio alterations and multi-variable ratio conversions.' },
            { title: 'GRE: ETS OG Word Problems practice', notes: 'Practice official word problem questions.' },
            { title: 'GRE: Ratios and Word Problems timed practice', notes: 'Solve 20 ratio/word problems under a strict 30-minute timer.' },
            { title: 'GRE: Week 6 Mistakes & Error Log Review', notes: 'Analyze translation errors and clarify ratio unit divisions.' },

            // Week 7: Aug 24 - 30, 2026
            { title: 'GRE: Manhattan 5 lb. Ch 17 (Two-Variable Word Problems)', notes: 'Solve systems of word equations, substitution, and mixture problems.' },
            { title: 'GRE: Manhattan 5 lb. Ch 18 (Rates & Work Q1-20)', notes: 'Solve distance-rate-time (d=rt) and average speed scenarios.' },
            { title: 'GRE: Manhattan 5 lb. Ch 18 (Rates & Work Q21-40)', notes: 'Solve cooperative work rate problems (1/A + 1/B = 1/T) and efficiency changes.' },
            { title: 'GRE: Manhattan 5 lb. Ch 19 (Variables-in-the-Choices)', notes: 'Solve VIC problems using algebraic simplification and strategic number picking.' },
            { title: 'GRE: ETS OG Ch 6 Practice Sets', notes: 'Practice official mixed rate and mixture word problems.' },
            { title: 'GRE: Timed Rates & Work drills', notes: 'Complete a 25-question mixed rate/work drill under timed conditions.' },
            { title: 'GRE: Week 7 Mistakes & Error Log Review', notes: 'Review mixture calculation traps and variables in choices shortcuts.' },

            // Week 8: Stats and data analysis
            { title: 'GRE: Manhattan 5 lb. Ch 21 (Averages, Medians, Mode Q1-25)', notes: 'Solve mean, median, mode, and range problems.' },
            { title: 'GRE: Averages and Weighted Averages practice', notes: 'Practice weighted averages and dynamic average adjustments.' },
            { title: 'GRE: Math Formula review', notes: 'Light review session of all formulas compiled so far.' },
            { title: 'GRE: Averages and Stats mini-quiz', notes: 'Solve 15 stats problems under a 20-minute timer.' },

            // Week 10: Probability & Combinatorics
            { title: 'GRE: ETS OG Ch 7 Math Review (Data Analysis)', notes: 'Read the official data review pages. Understand statistics and charts.' },
            { title: 'GRE: Manhattan 5 lb. Ch 23 (Probability & Combinatorics Q1-20)', notes: 'Solve fundamental counting principle, permutations, and combinations.' },
            { title: 'GRE: Manhattan 5 lb. Ch 23 (Probability & Combinatorics Q21-40)', notes: 'Solve basic probability, independent events, and conditional probability.' },
            { title: 'GRE: Manhattan 5 lb. Ch 23 (Overlapping Sets)', notes: 'Solve Venn diagram, double-matrix method, and set notation problems.' },
            { title: 'GRE: ETS OG Ch 6 Probability/Sets practice', notes: 'Practice official probability and overlapping sets questions.' },
            { title: 'GRE: Advanced Probability drills', notes: 'Drill complex combination and permutation scenarios.' },
            { title: 'GRE: Week 10 Mistakes & Error Log Review', notes: 'Review permutation and combination traps and formulas.' },

            // Week 11: Stats & Data Interpretation
            { title: 'GRE: Manhattan 5 lb. Ch 22 (Std Dev & Normal Dist)', notes: 'Understand normal curve properties, standard deviations, and z-scores.' },
            { title: 'GRE: Manhattan 5 lb. Ch 24 (Data Interpretation Q1-15)', notes: 'Practice reading tables, bar graphs, and line graphs.' },
            { title: 'GRE: Manhattan 5 lb. Ch 24 (Data Interpretation Q16-30)', notes: 'Practice reading pie charts, scatter plots, and complex multi-chart sets.' },
            { title: 'GRE: ETS OG Ch 6 (Data Interpretation Sets)', notes: 'Solve official data interpretation sets. Learn to filter out noise.' },
            { title: 'GRE: Data Interpretation timed practice', notes: 'Complete 3 Data Interpretation sets under a 20-minute timer.' },
            { title: 'GRE: Statistics and Normal distribution drills', notes: 'Drill standard deviation properties and normal curve percentage brackets.' },
            { title: 'GRE: Week 11 Mistakes & Error Log Review', notes: 'Review standard deviation and charts reading traps.' },

            // Week 12: Geometry
            { title: 'GRE: ETS OG Ch 7 Math Review (Geometry)', notes: 'Read the official geometry review. Note definitions of polygons and solids.' },
            { title: 'GRE: Manhattan 5 lb. Ch 25 (Polygons & Solids Q1-20)', notes: 'Solve interior angles, diagonals, surface area, and volume problems.' },
            { title: 'GRE: Manhattan 5 lb. Ch 27 (Triangles Q1-20)', notes: 'Solve Pythagorean theorem, special right triangles, and similarity.' },
            { title: 'GRE: Manhattan 5 lb. Ch 27 (Triangles Q21-40)', notes: 'Solve area formulas, inequalities in triangles, and coordinate triangles.' },
            { title: 'GRE: Geometry Discrete practice', notes: 'Practice official geometry questions. Focus on triangles and polygons.' },
            { title: 'GRE: Polygons and Triangles timed drill', notes: 'Solve 20 geometry problems under a strict 30-minute timer.' },
            { title: 'GRE: Week 12 Mistakes & Error Log Review', notes: 'Verify special right triangle ratios (30-60-90, 45-45-90).' },

            // Week 13: Circles & Cylinders
            { title: 'GRE: Manhattan 5 lb. Ch 26 (Circles & Cylinders)', notes: 'Solve arc length, sector area, tangent lines, and cylinder volume.' },
            { title: 'GRE: Manhattan 5 lb. Ch 28 (Coordinate Geometry Q1-20)', notes: 'Solve slope, y-intercept, midpoint, distance, and line equations.' },
            { title: 'GRE: Manhattan 5 lb. Ch 28 (Coordinate Geometry Q21-40)', notes: 'Focus on line intersections, quadrant properties, and slopes of perpendicular lines.' },
            { title: 'GRE: Manhattan 5 lb. Ch 29 (Mixed Geometry)', notes: 'Solve inscribed shapes and complex multi-concept geometry questions.' },
            { title: 'GRE: ETS OG Ch 6 Geometry Practice (Easy/Med/Hard)', notes: 'Solve official circle and coordinate geometry questions.' },
            { title: 'GRE: Advanced Geometry timed drill', notes: 'Solve 20 mixed geometry problems under a 30-minute timer.' },
            { title: 'GRE: Week 13 Mistakes & Error Log Review', notes: 'Log mistakes in inscribed angles and slope calculations.' },

            // Week 14: Advanced Quant & Verbal Intro
            { title: 'GRE: Manhattan 5 lb. Ch 30 (Advanced Quant Q1-15)', notes: 'Tackle the hardest quant questions in the book. Focus on strategy.' },
            { title: 'GRE: Manhattan 5 lb. Ch 30 (Advanced Quant Q16-30)', notes: 'Tackle the remaining advanced quant questions. Focus on time limits.' },
            { title: 'GRE: ETS OG Ch 3 (Verbal Reasoning Overview)', notes: 'Learn official strategies for Text Completion (TC) and Sentence Equivalence (SE).' },
            { title: 'GRE: ETS OG Ch 4 Verbal Set 1 (Discrete Easy)', notes: 'Solve Easy Text Completion and Sentence Equivalence questions.' },
            { title: 'GRE: ETS OG Ch 4 Verbal Set 2 (RC Easy)', notes: 'Solve Easy Reading Comprehension questions.' },
            { title: 'GRE: Verbal Strategy & Vocab Check', notes: 'Review vocabulary list. Consolidate synonym pairs for Sentence Equivalence.' },
            { title: 'GRE: Week 14 Mistakes & Error Log Review', notes: 'Review Advanced Quant traps and Verbal logic patterns.' },

            // Week 15: Verbal Medium & Hard
            { title: 'GRE: ETS OG Ch 4 Verbal Set 3 (Discrete Medium)', notes: 'Practice Medium Text Completion and Sentence Equivalence.' },
            { title: 'GRE: ETS OG Ch 4 Verbal Set 4 (RC Medium)', notes: 'Practice Medium Reading Comprehension and critical reasoning.' },
            { title: 'GRE: ETS OG Ch 4 Verbal Set 5 (Discrete Hard)', notes: 'Solve Hard Text Completion and Sentence Equivalence. Spot double/triple blanks.' },
            { title: 'GRE: ETS OG Ch 4 Verbal Set 6 (RC Hard)', notes: 'Solve Hard Reading Comprehension questions. Identify main idea and tone.' },
            { title: 'GRE: ETS OG Ch 2 (Analytical Writing Strategy)', notes: 'Understand the Analyze an Issue task structure and scoring guidelines.' },
            { title: 'GRE: Full Verbal Section Practice', notes: 'Complete a full verbal practice set under a strict 30-minute timer.' },
            { title: 'GRE: Week 15 Mistakes & Error Log Review', notes: 'Log vocabulary words and logic gaps in hard RC passages.' },

            // Week 16: Practice Tests
            { title: 'GRE: ETS OG Ch 8 (Practice Test 1 Verbal)', notes: 'Complete the Verbal sections of Practice Test 1 under timed conditions.' },
            { title: 'GRE: ETS OG Ch 8 (Practice Test 1 Quant)', notes: 'Complete the Quant sections of Practice Test 1 under timed conditions.' },
            { title: 'GRE: Review Practice Test 1 Errors', notes: 'Deeply review all mistakes in Practice Test 1. Log them.' },
            { title: 'GRE: ETS OG Ch 9 (Practice Test 2 Full)', notes: 'Complete the full Practice Test 2 in a single, timed sitting.' },
            { title: 'GRE: Review Practice Test 2 Errors', notes: 'Deeply review all mistakes in Practice Test 2. Log them.' },
            { title: 'GRE: PowerPrep Online Practice Test 1', notes: 'Take the free official PowerPrep online test under exam-realistic conditions.' },
            { title: 'GRE: Final GRE Study Review & Strategy Check', notes: 'Review entire error log, formula cheat-sheet, and exam-day time management plan.' }
        ];

        let currentDate = new Date('2026-07-13T00:00:00');
        let taskIndex = 0;

        while (taskIndex < greTasks.length) {
            const dateStr = formatDateString(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate());

            // Skip if day is an exam day, within 2 weeks of exams, or a public holiday
            const isExam = !!getExamType(dateStr);
            const isWithinTwoWeeks = isWithinTwoWeeksOfExam(dateStr);
            const isHoliday = !!checkIsHoliday(dateStr);

            if (!isExam && !isWithinTwoWeeks && !isHoliday) {
                const task = greTasks[taskIndex];
                if (!state.events[dateStr]) {
                    state.events[dateStr] = [];
                }

                // Add GRE event if not already present
                const exists = state.events[dateStr].some(ev => ev.title === task.title);
                if (!exists) {
                    state.events[dateStr].push({
                        id: 'gre-' + dateStr,
                        title: task.title,
                        time: '08:00', // Default study hour
                        category: 'work', // Renders with deep systems blue
                        notes: task.notes
                    });
                    state.events[dateStr].sort((a, b) => a.time.localeCompare(b.time));
                }
                taskIndex++;
            }

            // Increment date by 1 day
            currentDate.setDate(currentDate.getDate() + 1);
        }
    }

    // --- DOM ELEMENTS ---
    const calendarGrid = document.getElementById('calendar-grid');
    const year2026Btn = document.getElementById('year-2026-btn');
    const year2027Btn = document.getElementById('year-2027-btn');
    
    // Theme Switcher Elements
    const themeButtons = document.querySelectorAll('.theme-btn');
    
    // Search and Filter Elements
    const searchInput = document.getElementById('search-events');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Sidebar Panels
    const dayViewPanel = document.getElementById('day-view-panel');
    
    // Sidebar Day View Details
    const sidebarDayName = document.getElementById('sidebar-day-name');
    const sidebarDateString = document.getElementById('sidebar-date-string');
    const eventsList = document.getElementById('events-list');
    const todayBtn = document.getElementById('today-btn');
    
    // Event Form
    const toggleFormBtn = document.getElementById('toggle-form-btn');
    const addEventForm = document.getElementById('add-event-form');
    const eventTitleInput = document.getElementById('event-title');
    const eventTimeInput = document.getElementById('event-time');
    const eventCategorySelect = document.getElementById('event-category');
    const eventNotesInput = document.getElementById('event-notes');
    const cancelEventBtn = document.getElementById('cancel-event-btn');
    


    // --- MONTH NAMES & WEEKDAYS ---
    const MONTH_NAMES = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    // --- INITIALIZATION ---
    function init() {
        loadLocalStorage();
        setupTheme();
        
        // Dynamically create hover tooltip element if not present
        let tooltipEl = document.getElementById('calendar-tooltip');
        if (!tooltipEl) {
            tooltipEl = document.createElement('div');
            tooltipEl.id = 'calendar-tooltip';
            tooltipEl.className = 'calendar-tooltip';
            document.body.appendChild(tooltipEl);
        }
        
        // Calculate Sem 5 working days
        state.sem5WorkingDays = calculateSem5WorkingDays();
        // Calculate Sem 6 working days
        state.sem6WorkingDays = calculateSem6WorkingDays();
        
        registerEventListeners();
        renderCalendar();
        updateDayView();
    }

    // Helper to calculate active working days for Semester 5 (Starts July 9 to Nov 18, 2026)
    // Excludes weekends, public holidays, and mid-sem/end-sem exam days
    function calculateSem5WorkingDays() {
        let current = new Date('2026-07-09T00:00:00');
        const end = new Date('2026-11-18T00:00:00');
        const workingDays = [];
        
        while (current <= end) {
            const dateStr = formatDateString(current.getFullYear(), current.getMonth(), current.getDate());
            const dayOfWeek = current.getDay();
            const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
            const isHoliday = !!checkIsHoliday(dateStr);
            const isExam = !!getExamType(dateStr);
            
            if (!isWeekend && !isHoliday && !isExam) {
                workingDays.push(dateStr);
            }
            current.setDate(current.getDate() + 1);
        }
        
        return workingDays;
    }

    // Helper to calculate active working days for Semester 6 (Starts Dec 1, 2026 to April 12, 2027)
    // Excludes weekends, public holidays, and mid-sem/end-sem exam days
    function calculateSem6WorkingDays() {
        let current = new Date('2026-12-01T00:00:00');
        const end = new Date('2027-04-12T00:00:00');
        const workingDays = [];
        
        while (current <= end) {
            const dateStr = formatDateString(current.getFullYear(), current.getMonth(), current.getDate());
            const dayOfWeek = current.getDay();
            const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
            const isHoliday = !!checkIsHoliday(dateStr);
            const isExam = !!getExamType(dateStr);
            
            if (!isWeekend && !isHoliday && !isExam) {
                workingDays.push(dateStr);
            }
            current.setDate(current.getDate() + 1);
        }
        
        return workingDays;
    }

    // --- LOCAL STORAGE HANDLING ---
    function loadLocalStorage() {
        // Load Events (Bumped to v11 to clear cache and update events database)
        const savedEvents = localStorage.getItem('aura_calendar_events_v11');
        if (savedEvents) {
            try {
                state.events = JSON.parse(savedEvents);
                // Clean existing academic and GRE events to prevent duplicates or stale plans on load
                for (let date in state.events) {
                    state.events[date] = state.events[date].filter(ev => ev.id && !ev.id.startsWith('gre-') && !ev.id.startsWith('acad-'));
                }
                populateAcademicEvents();
                populateGREStudyEvents();
            } catch (e) {
                console.error("Failed to parse saved events", e);
                state.events = {};
                populateAcademicEvents();
                populateGREStudyEvents();
                saveEventsToLocalStorage();
            }
        } else {
            // Start with pre-populated academic calendar events
            state.events = {};
            populateAcademicEvents();
            populateGREStudyEvents();
            saveEventsToLocalStorage();
        }

        // Load Theme
        const savedTheme = localStorage.getItem('aura_calendar_theme');
        if (savedTheme) {
            state.theme = savedTheme;
        }
    }

    function saveEventsToLocalStorage() {
        localStorage.setItem('aura_calendar_events_v11', JSON.stringify(state.events));
    }

    // --- THEME MANAGEMENT ---
    function setupTheme() {
        // Remove any existing theme classes
        document.body.className = `theme-${state.theme}`;
        
        // Update theme buttons
        themeButtons.forEach(btn => {
            if (btn.dataset.theme === state.theme) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    function changeTheme(themeName) {
        state.theme = themeName;
        localStorage.setItem('aura_calendar_theme', themeName);
        setupTheme();
    }

    // --- CALENDAR GENERATOR ---
    function renderCalendar() {
        calendarGrid.innerHTML = '';
        
        // Render 12 months for 2026, and only 6 months for 2027 (removing July-Dec 2027)
        const totalMonths = state.currentYear === 2027 ? 6 : 12;
        
        for (let month = 0; month < totalMonths; month++) {
            const monthCard = createMonthCard(state.currentYear, month);
            calendarGrid.appendChild(monthCard);
        }
    }

    function createMonthCard(year, month) {
        const card = document.createElement('div');
        card.className = 'month-card';
        card.style.animationDelay = `${month * 0.08}s`;
        
        // Month Title
        const header = document.createElement('div');
        header.className = 'month-header';
        header.textContent = MONTH_NAMES[month];
        card.appendChild(header);
        
        // Weekdays Header Row
        const weekdaysRow = document.createElement('div');
        weekdaysRow.className = 'weekdays-row';
        WEEKDAYS.forEach(day => {
            const label = document.createElement('div');
            label.className = 'weekday-label';
            label.textContent = day.substring(0, 2);
            weekdaysRow.appendChild(label);
        });
        card.appendChild(weekdaysRow);
        
        // Days Grid
        const daysGrid = document.createElement('div');
        daysGrid.className = 'days-grid';
        
        // Calendar Math
        const firstDayIndex = new Date(year, month, 1).getDay();
        const totalDays = new Date(year, month + 1, 0).getDate();
        
        // Padding Days (Empty Cells)
        for (let i = 0; i < firstDayIndex; i++) {
            const emptyCell = document.createElement('div');
            emptyCell.className = 'day-cell empty-cell';
            daysGrid.appendChild(emptyCell);
        }
        
        // Month Days
        for (let day = 1; day <= totalDays; day++) {
            const dayCell = document.createElement('div');
            dayCell.className = 'day-cell';
            dayCell.textContent = day;
            
            const dateStr = formatDateString(year, month, day);
            dayCell.dataset.date = dateStr;
            
            // Check if Today
            if (dateStr === state.realToday) {
                dayCell.classList.add('today');
            }
            
            // Check if Selected
            if (dateStr === state.selectedDate) {
                dayCell.classList.add('selected');
            }
            
            const dayOfWeek = new Date(year, month, day).getDay();
            const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
            const isHoliday = !!checkIsHoliday(dateStr);
            
            // Check if Past Date (Jan 1, 2026 to June 14, 2026)
            if (dateStr < state.realToday) {
                dayCell.classList.add('past');
            } else {
                // Determine Exam Period Blocks (takes precedence over weekends/holidays)
                const examType = getExamType(dateStr);
                if (examType === 'mid-sem' || examType === 'lab-exam') {
                    dayCell.classList.add('mid-sem-day');
                } else if (examType === 'end-sem') {
                    dayCell.classList.add('end-sem-day');
                } else {
                    // Standard Holiday and Weekend logic
                    if (isHoliday) {
                        dayCell.classList.add('holiday-day');
                    }
                    if (isWeekend) {
                        dayCell.classList.add('weekend');
                    }
                }
            }
            
            // Render Sem 5 remaining working days counter
            if (state.sem5WorkingDays && state.sem5WorkingDays.includes(dateStr)) {
                const idx = state.sem5WorkingDays.indexOf(dateStr);
                const dayNum = idx + 1;
                
                const counter = document.createElement('span');
                counter.className = 'day-cell-counter';
                counter.textContent = dayNum;
                dayCell.appendChild(counter);
            }
            
            // Render Sem 6 remaining working days counter
            if (state.sem6WorkingDays && state.sem6WorkingDays.includes(dateStr)) {
                const idx = state.sem6WorkingDays.indexOf(dateStr);
                const dayNum = idx + 1;
                
                const counter = document.createElement('span');
                counter.className = 'day-cell-counter-left';
                counter.textContent = dayNum;
                dayCell.appendChild(counter);
            }

            // Render Event Dots and Academic Markers
            const dayEvents = state.events[dateStr] || [];
            if (dayEvents.length > 0) {
                const hasAcademic = dayEvents.some(ev => ev.id && ev.id.startsWith('acad-'));
                if (hasAcademic) {
                    dayCell.classList.add('academic-day');
                }
                const hasGRE = dayEvents.some(ev => ev.id && ev.id.startsWith('gre-'));
                if (hasGRE) {
                    dayCell.classList.add('gre-day');
                }

                const dotsContainer = document.createElement('div');
                dotsContainer.className = 'day-dots';
                
                // Get unique categories for this day to avoid repeating same dot color (excluding academic)
                const uniqueCategories = [...new Set(
                    dayEvents
                        .filter(ev => !ev.id || !ev.id.startsWith('acad-'))
                        .map(ev => ev.category)
                )];
                uniqueCategories.forEach(cat => {
                    const dot = document.createElement('span');
                    dot.className = `day-dot ${cat}`;
                    dotsContainer.appendChild(dot);
                });
                
                if (dotsContainer.children.length > 0) {
                    dayCell.appendChild(dotsContainer);
                }
            }
            
            // Mouse events for floating tooltips
            dayCell.addEventListener('mouseenter', (e) => {
                showTooltip(e, dateStr);
            });
            dayCell.addEventListener('mousemove', (e) => {
                positionTooltip(e);
            });
            dayCell.addEventListener('mouseleave', () => {
                hideTooltip();
            });
            
            // Click Event
            dayCell.addEventListener('click', () => {
                selectDate(dateStr);
            });
            
            daysGrid.appendChild(dayCell);
        }
        
        card.appendChild(daysGrid);
        return card;
    }

    // --- STATE MUTATORS / ACTIONS ---
    function selectDate(dateStr) {
        state.selectedDate = dateStr;
        
        // Update selected class in DOM directly for quick response
        document.querySelectorAll('.day-cell.selected').forEach(cell => {
            cell.classList.remove('selected');
        });
        const selectedCell = document.querySelector(`.day-cell[data-date="${dateStr}"]`);
        if (selectedCell) {
            selectedCell.classList.add('selected');
        }
        
        updateDayView();
        
        // If year in selected date is different from currentYear, switch year
        const selectedYear = parseInt(dateStr.split('-')[0]);
        if (selectedYear !== state.currentYear) {
            switchYear(selectedYear);
        }
    }

    function switchYear(year) {
        state.currentYear = year;
        
        // Slide exit transition
        calendarGrid.classList.add('grid-transition-out');
        
        if (year === 2026) {
            year2026Btn.classList.add('active');
            year2027Btn.classList.remove('active');
            year2026Btn.setAttribute('aria-selected', 'true');
            year2027Btn.setAttribute('aria-selected', 'false');
        } else {
            year2026Btn.classList.remove('active');
            year2027Btn.classList.add('active');
            year2026Btn.setAttribute('aria-selected', 'false');
            year2027Btn.setAttribute('aria-selected', 'true');
        }
        
        setTimeout(() => {
            renderCalendar();
            calendarGrid.classList.remove('grid-transition-out');
        }, 250); // Matches the css animation length
    }

    // --- SIDEBAR PRESENTERS ---
    function updateDayView() {
        const dateObj = new Date(state.selectedDate + 'T00:00:00'); // Prevent timezone offset issues
        
        // Update headers
        sidebarDayName.textContent = dateObj.toLocaleDateString('en-US', { weekday: 'long' });
        sidebarDateString.textContent = dateObj.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
        
        // Render events list
        eventsList.innerHTML = '';
        const dayEvents = state.events[state.selectedDate] || [];
        const isHoliday = checkIsHoliday(state.selectedDate);
        
        // Apply search and filter
        let filteredEvents = dayEvents.filter(event => {
            // Check category filter
            const matchesCategory = state.filterCategory === 'all' || 
                                    event.category === state.filterCategory ||
                                    (event.id && event.id.startsWith('acad-') && state.filterCategory === 'work');
            
            // Check search query
            const searchLower = state.searchQuery.toLowerCase();
            const matchesSearch = !state.searchQuery ||
                                  event.title.toLowerCase().includes(searchLower) ||
                                  (event.notes && event.notes.toLowerCase().includes(searchLower));
            
            return matchesCategory && matchesSearch;
        });
        
        const showHolidayCard = !!isHoliday;
        
        if (filteredEvents.length === 0 && !showHolidayCard) {
            eventsList.innerHTML = `
                <div class="empty-state">
                    <i class="fa-regular fa-bell-slash"></i>
                    <p>No events scheduled for this day.</p>
                </div>
            `;
        } else {
            // Render holiday card first if it exists
            if (showHolidayCard) {
                const holidayItem = document.createElement('div');
                holidayItem.className = 'event-item holiday-item-sidebar';
                holidayItem.style.borderLeftColor = 'var(--color-urgent)';
                holidayItem.innerHTML = `
                    <div class="event-details">
                        <span class="event-item-title" style="color: var(--color-urgent); font-weight: 700; display: flex; align-items: center; gap: 6px;">
                            ${isHoliday}
                        </span>
                        <div class="event-item-meta" style="margin-top: 4px;">
                            <span class="badge" style="background: rgba(244, 63, 94, 0.1); color: var(--color-urgent); border: 1px solid rgba(244, 63, 94, 0.2);">Public Holiday</span>
                        </div>
                    </div>
                `;
                eventsList.appendChild(holidayItem);
            }
            
            filteredEvents.forEach(event => {
                const eventItem = document.createElement('div');
                const isAcademic = event.id && event.id.startsWith('acad-');
                
                if (isAcademic) {
                    eventItem.className = `event-item academic-item cat-${event.category}`;
                } else {
                    eventItem.className = `event-item cat-${event.category}`;
                }
                
                eventItem.innerHTML = `
                    <div class="event-details">
                        <span class="event-item-title">
                            ${escapeHTML(event.title)}
                        </span>
                        <div class="event-item-meta">
                            <span><i class="fa-regular fa-clock"></i> ${event.time}</span>
                            <span class="badge">${isAcademic ? 'Academic' : event.category}</span>
                        </div>
                        ${event.notes ? `<p class="event-item-notes">${escapeHTML(event.notes)}</p>` : ''}
                    </div>
                    ${isAcademic ? '' : `
                    <button class="delete-event-btn" data-id="${event.id}" title="Delete event">
                        <i class="fa-regular fa-trash-can"></i>
                    </button>
                    `}
                `;
                
                // Add Delete Event Listener (only for user events)
                if (!isAcademic) {
                    eventItem.querySelector('.delete-event-btn').addEventListener('click', (e) => {
                        e.stopPropagation(); // Avoid triggering day cell selection
                        deleteEvent(state.selectedDate, event.id);
                    });
                }
                
                eventsList.appendChild(eventItem);
            });
        }
    }





    // --- FORM ACTIONS ---
    function openForm() {
        toggleFormBtn.classList.add('hidden');
        addEventForm.classList.remove('hidden');
        
        // Pre-fill time with current time or set default
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        eventTimeInput.value = `${hours}:${minutes}`;
        
        eventTitleInput.focus();
    }

    function closeForm() {
        addEventForm.reset();
        addEventForm.classList.add('hidden');
        toggleFormBtn.classList.remove('hidden');
    }

    function handleFormSubmit(e) {
        e.preventDefault();
        
        const title = eventTitleInput.value.trim();
        const time = eventTimeInput.value;
        const category = eventCategorySelect.value;
        const notes = eventNotesInput.value.trim();
        
        if (!title || !time || !category) return;
        
        const newEvent = {
            id: String(Date.now()),
            title,
            time,
            category,
            notes
        };
        
        if (!state.events[state.selectedDate]) {
            state.events[state.selectedDate] = [];
        }
        
        // Add event and sort by time
        state.events[state.selectedDate].push(newEvent);
        state.events[state.selectedDate].sort((a, b) => a.time.localeCompare(b.time));
        
        saveEventsToLocalStorage();
        closeForm();
        
        // Re-render components
        renderCalendar();
        updateDayView();
    }

    function deleteEvent(dateStr, eventId) {
        if (!state.events[dateStr]) return;
        
        state.events[dateStr] = state.events[dateStr].filter(ev => ev.id !== eventId);
        
        // Clean up empty days
        if (state.events[dateStr].length === 0) {
            delete state.events[dateStr];
        }
        
        saveEventsToLocalStorage();
        
        // Re-render components
        renderCalendar();
        updateDayView();
    }



    // --- EVENT LISTENERS REGISTER ---
    function registerEventListeners() {
        // Theme toggles
        themeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                changeTheme(btn.dataset.theme);
            });
        });

        // Year toggles
        year2026Btn.addEventListener('click', () => switchYear(2026));
        year2027Btn.addEventListener('click', () => switchYear(2027));
        
        // Today Shortcut
        todayBtn.addEventListener('click', () => {
            selectDate(state.realToday);
        });
        
        // Search events
        searchInput.addEventListener('input', (e) => {
            state.searchQuery = e.target.value;
            updateDayView();
        });
        
        // Filter events by category
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active state
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                state.filterCategory = btn.dataset.filter;
                updateDayView();
            });
        });
        
        // Event Form toggles
        toggleFormBtn.addEventListener('click', openForm);
        cancelEventBtn.addEventListener('click', closeForm);
        addEventForm.addEventListener('submit', handleFormSubmit);
        
    }

    // --- HELPER UTILITIES ---
    function formatDateString(year, month, day) {
        const mm = String(month + 1).padStart(2, '0');
        const dd = String(day).padStart(2, '0');
        return `${year}-${mm}-${dd}`;
    }

    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }

    // Run the app!
    init();
});
