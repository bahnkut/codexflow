// ===== script.js =====
// The Codex of Flow - Interactive Book Logic

(function() {
    // ----- DATA from "The Codex of Flow" (PDF content) -----
    const chapters = [
        {
            id: 0,
            title: "The Unfolding Stream",
            core: "Reality as continuous motion; nothing stays the same.",
            question: "What is always moving?",
            content: `
                <p class="teaching-text"><strong>1.</strong> Do not search for solid ground; look instead to the flowing riverbed.</p>
                <p class="teaching-text"><strong>2.</strong> For nothing in this moment lasts exactly as it was before, nor will it remain so.</p>
                <p class="teaching-text"><strong>3.</strong> The morning light that touched your window yesterday has moved on, and so must thought.</p>
                <p class="teaching-text"><strong>4.</strong> Joy is a bright bloom, beautiful, yes—but its peak always curves downward toward rest.</p>
                <p class="teaching-text"><strong>5.</strong> Grief is deep water; remember that even the deepest pool will eventually catch the sun's reflection.</p>
                <p class="teaching-text"><strong>6.</strong> The stone seems solid, yet it wears down to sand with time and gentle rain.</p>
                <p class="teaching-text"><strong>7.</strong> Do not cling fiercely to what you love today, lest tomorrow's tide pull it away.</p>
                <p class="teaching-text"><strong>8.</strong> Look at your hand: watch how the blood flows; see the skin shift beneath the sun.</p>
                <p class="teaching-text"><strong>9.</strong> This movement—this becoming—is the only constant thing we have ever known.</p>
                <p class="teaching-text"><strong>10.</strong> The Stream does not ask permission to change its course, and we must learn to flow with it.</p>
                <div class="commentary-box"><i class="fas fa-quote-left"></i> Little one, the mistake is thinking that happiness is a permanent place you can arrive at. It is simply an intense color on the current—beautiful, but always moving.</div>
                <div class="practical-apply"><i class="fas fa-hand-peace" style="margin-right:8px;"></i> <strong>Practical Application:</strong> Throughout your day, pause three times and simply notice five things changing around you (a leaf, breath rising, light shifting). This builds 'Stream-Sight.'</div>
            `
        },
        {
            id: 1,
            title: "Illusion of the Fixed Self",
            core: "Deconstructing the separate 'Me'; realizing patterns.",
            question: "Who am I, truly?",
            content: `
                <p class="teaching-text"><strong>Core Teaching:</strong> The "I" is a narrative, not a noun. We are awareness observing experience, not the experience itself.</p>
                <p class="teaching-text">The word "I" feels so strong, doesn't it? It sounds like bedrock, absolute and certain. But what <em>is</em> this "I"? Is it the body that aches when we are tired? Is it the memories we cherish? When those fade, does the 'I' vanish entirely? No.</p>
                <p class="teaching-text">The self is more like an orchestra: The violinist plays their notes (thought), the cellist provides the harmony (feeling), and the conductor guides the timing (habit). There is no single "Conductor." Only the shared space <em>between</em> the notes.</p>
                <p class="teaching-text">To see this illusion—that separation exists—is the first great freedom granted to the heart. You are not your thoughts; you are the spacious, quiet awareness that holds all of them.</p>
                <div class="commentary-box"><i class="fas fa-quote-left"></i> When a thought arrives: "I am failing." Do not argue with it, and do not accept it as ultimate truth. Simply whisper: "A thought of failure is passing through my awareness." This small shift creates distance.</div>
                <div class="cross-ref"><i class="fas fa-link"></i> See Chapter V for how this awareness allows one to practice Compassion without draining the self's vital energy.</div>
            `
        },
        {
            id: 2,
            title: "The Law of Resonance",
            core: "Every vibration sends ripples outward; every action returns a pattern.",
            question: "How do my actions echo?",
            content: `
                <p class="teaching-text"><strong>Core Teaching:</strong> Every vibration sends ripples outward; every action, no matter how small or secret, returns a pattern to the self.</p>
                <p class="teaching-text">Imagine one single drop hitting still water. That impact creates rings that spread until they vanish at the edge. Every word spoken, every choice made—even in secrecy—sends out such patterned rings.</p>
                <p class="teaching-text">These are not debts owed by an external Judge, but natural consequences of force applied to substance.</p>
                <p class="teaching-text">If you wish for peace (the desired effect), you must first <em>embody</em> stillness in your own center. If you desire kindness returned, plant the seed outward without expecting a harvest back.</p>
                <p class="teaching-text">The resonance is automatic; it is physics for the soul. The pattern is mathematical and deeply reliable.</p>
                <p class="teaching-text">To act ethically means treating every person as if your truest self were observed by a perfectly honest mirror.</p>
                <div class="commentary-box"><i class="fas fa-quote-left"></i> We are all tuned instruments in one great orchestra. If one string snaps due to tension or neglect, it affects the pitch of every other string nearby.</div>
                <div class="cross-ref"><i class="fas fa-link"></i> The weight of this law makes Release (Chapter IV) a necessity; we must let go of needing outcomes because the pattern will correct itself regardless of our struggle.</div>
            `
        },
        {
            id: 3,
            title: "The Art of Release",
            core: "True strength lies in yielding to the inevitable rhythm.",
            question: "What does it mean to let go?",
            content: `
                <p class="teaching-text"><strong>Core Teaching:</strong> True strength lies in yielding to the inevitable rhythm—the ultimate act of profound trust.</p>
                <p class="teaching-text">We spend our days building elaborate safety nets, detailed schedules, and rigid plans. This desperate need for total control is where all internal suffering lodges itself like dust in the lungs.</p>
                <p class="teaching-text">To let go is not to fail; it is to honor the tide—the force that never argues with the rocks, nor curses the shore. It simply <em>is</em>.</p>
                <p class="teaching-text">We must learn to be like water: yielding everywhere, yet possessing immense power to wear down what seems unyielding over time.</p>
                <p class="teaching-text">True strength is found when your hands are empty of expectation, allowing you to simply exist in the breath between moments.</p>
                <div class="commentary-box"><i class="fas fa-quote-left"></i> This is the greatest gift we give ourselves. We promise to try our best in the moment, but we vow nothing about tomorrow's weather.</div>
                <div class="cross-ref"><i class="fas fa-link"></i> This surrender allows us to participate fully in the Stream of Chapter I, accepting that even our most careful plans are destined for change.</div>
            `
        },
        {
            id: 4,
            title: "Attunement (The Practical Way)",
            core: "Attunement is the constant choice to listen—open to what the moment reveals.",
            question: "How do I remain open?",
            content: `
                <p class="teaching-text"><strong>Core Teaching:</strong> Attunement is the constant choice to <em>listen</em>—to remain open to what the moment reveals, without judgment or agenda.</p>
                <p class="teaching-text">To be attuned is simply choosing to listen with all parts of your being open. It means seeing every experience as a lesson in flow, not an obstacle needing forceful removal.</p>
                <p class="teaching-text">When anger flares—do not judge the fire; simply notice its heat rising where it gathers (Observation). When sadness washes over you—acknowledge that it is just a cloud passing through awareness, nothing more substantial than air. When joy comes—receive it fully, knowing its departure is guaranteed by the Stream itself (Impermanence).</p>
                <p class="teaching-text">The goal is to become a receptive mirror: reflecting truth back without distortion or judgment.</p>
                <div class="commentary-box"><i class="fas fa-quote-left"></i> To be attuned is to accept ambiguity. When you feel confused, do not search for the single correct answer; instead, notice the beautiful complexity of having no simple answer.</div>
                <div style="margin-top:1.2rem; font-style:italic; color:#4d4038; border-top:1px solid #d8cdc2; padding-top:1rem;">Final Reflection: The journey never concludes because the self itself is defined by movement. We are forever tuning the instrument back towards its natural, quiet resonance.</div>
            `
        }
    ];

    // ----- state -----
    let currentIndex = 0;
    const total = chapters.length;

    // DOM refs
    const pageContent = document.getElementById('pageContent');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const chapterIndicator = document.getElementById('chapterIndicator');
    const tocContainer = document.getElementById('tocContainer');

    // render chapter by index
    function renderChapter(index) {
        const ch = chapters[index];
        if (!ch) return;
        // build html
        const html = `
            <div class="chapter-head">${ch.title}</div>
            <div class="core-tag"><i class="fas fa-circle" style="font-size:0.4rem; vertical-align:middle; margin-right:6px;"></i> ${ch.core}</div>
            <div style="font-size:0.85rem; font-weight:300; color:#5d4e42; margin-bottom: 1.2rem;"><i class="fas fa-question-circle"></i> ${ch.question}</div>
            ${ch.content}
        `;
        pageContent.innerHTML = html;
        // update indicator
        const roman = ['I','II','III','IV','V'];
        chapterIndicator.textContent = `${roman[index] || index+1} · ${ch.title}`;
        // re-trigger fade
        pageContent.classList.remove('fade-transition');
        void pageContent.offsetWidth;
        pageContent.classList.add('fade-transition');

        // update buttons
        prevBtn.disabled = (index === 0);
        nextBtn.disabled = (index === total-1);
        prevBtn.style.opacity = (index === 0) ? '0.4' : '1';
        nextBtn.style.opacity = (index === total-1) ? '0.4' : '1';
    }

    // build TOC
    function buildTOC() {
        tocContainer.innerHTML = '';
        chapters.forEach((ch, idx) => {
            const btn = document.createElement('button');
            btn.className = 'toc-chapter';
            const roman = ['I','II','III','IV','V'];
            btn.innerHTML = `<i class="fas fa-book-open"></i> ${roman[idx] || idx+1}. ${ch.title}`;
            btn.setAttribute('data-index', idx);
            btn.addEventListener('click', function(e) {
                const index = parseInt(this.getAttribute('data-index'), 10);
                if (index !== currentIndex) {
                    currentIndex = index;
                    renderChapter(currentIndex);
                }
            });
            tocContainer.appendChild(btn);
        });
    }

    // event listeners for nav
    function initNav() {
        prevBtn.addEventListener('click', function() {
            if (currentIndex > 0) {
                currentIndex--;
                renderChapter(currentIndex);
            }
        });
        nextBtn.addEventListener('click', function() {
            if (currentIndex < total-1) {
                currentIndex++;
                renderChapter(currentIndex);
            }
        });
    }

    // keyboard support
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft' && currentIndex > 0) {
            currentIndex--;
            renderChapter(currentIndex);
            e.preventDefault();
        } else if (e.key === 'ArrowRight' && currentIndex < total-1) {
            currentIndex++;
            renderChapter(currentIndex);
            e.preventDefault();
        }
    });

    // ----- INIT -----
    buildTOC();
    renderChapter(0);
    initNav();
})();