    document.addEventListener("click", (event) => {                                                                                                                
        // 1. Switch Tab Sidebar (Manual | Package)                                                                                                                
        const tab = event.target.closest("[data-side-tab]");                                                                                                       
        if (tab) {                                                                                                                                                 
            const targetId = tab.dataset.sideTab;                                                                                                                  
            document.querySelectorAll("[data-side-tab]").forEach((t) => {                                                                                          
                const active = t === tab;                                                                                                                          
                t.setAttribute("aria-selected", String(active));                                                                                                   
                document.getElementById(t.dataset.sideTab)?.classList.toggle("hidden", !active);                                                                   
            });                                                                                                                                                    
            return;                                                                                                                                                
        }                                                                                                                                                          
                                                                                                                                                                   
        // 2. Toggle Dropdown Documentation (kanan)                                                                                                                
        const verBtn = event.target.closest("#doc-ver-toggle");                                                                                                    
        const verMenu = document.getElementById("doc-ver-menu");                                                                                                   
        if (verBtn && verMenu) {                                                                                                                                   
            const isHidden = verMenu.classList.toggle("hidden");                                                                                                   
            verBtn.setAttribute("aria-expanded", String(!isHidden));                                                                                               
            return;                                                                                                                                                
        }
  
        // 3. Pilih opsi di Dropdown -> filter card Documentation
        const opt = event.target.closest("[data-doc-filter]");
        if (opt && verMenu) {
            const filter = opt.dataset.docFilter;
            const label = document.getElementById("doc-ver-label");
            if (label) label.textContent = opt.querySelector("span")?.textContent || "All Chapters";
  
            document.querySelectorAll("[data-doc-filter]").forEach((o) => {
                o.toggleAttribute("aria-current", o === opt);                                                                                                      
            });                                                                                                                                                    
                                                                                                                                                                   
            document.querySelectorAll(".doc-card[data-chapter]").forEach((card) => {                                                                               
                const show = filter === "all" || card.dataset.chapter === filter;                                                                                  
                card.classList.toggle("hidden", !show);                                                                                                            
            });
  
            verMenu.classList.add("hidden");
            document.getElementById("doc-ver-toggle")?.setAttribute("aria-expanded", "false");                                                                     
            return;
        }                                                                                                                                                          
                                                                                                                                                                   
        // 4. Klik luar -> tutup dropdown kanan
        if (verMenu && !verMenu.classList.contains("hidden") && !event.target.closest(".ver-drop")) {
            verMenu.classList.add("hidden");                                                                                                                       
            document.getElementById("doc-ver-toggle")?.setAttribute("aria-expanded", "false");                                                                     
        }                                                                                                                                                          
    });