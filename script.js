document.addEventListener("DOMContentLoaded", function () {

	/* ---------------------------------------------------
	   1. DATA — edit these arrays to add/change content
	--------------------------------------------------- */
	const amenities = [
		{ icon: "hotels.webp", label: "Hotel" },
		{ icon: "sightseeings.webp", label: "Sightseeing" },
		{ icon: "transfer.webp", label: "Transfer" },
		{ icon: "activity.webp", label: "Activity" }
	];

	const inclusions = ["Welcome Tea", "Pick Up and Drop Service", "Night Stay at Hotel"];

	const packages = [
		{ img: "pkg1.webp", title: "Himachal Retreat" },
		{ img: "pkg2.webp", title: "Best of Himachal" },
		{ img: "pkg3.webp", title: "Best of Manali 3N by Bus" },
		{ img: "pkg4.webp", title: "Memorable Himachal Package" },
		{ img: "pkg5.webp", title: "Best of Shimla Package" },
		{ img: "pkg6.webp", title: "Shimla and Manali with Kullu" },
		{ img: "pkg7.webp", title: "Relaxing Manali" },
		{ img: "pkg8.webp", title: "Awesome Himachal Holiday" },
		{ img: "pkg9.webp", title: "Best of Himachal - Group Tour" },
		{ img: "pkg10.webp", title: "Wonderful Jibhi, Kasol & Manali Trip" },
		{ img: "pkg11.webp", title: "Splendid Shimla, Kullu & Manali" },
		{ img: "pkg12.webp", title: "Spellbinding Himachal Vacay with Amritsar" },
		{ img: "pkg13.webp", title: "Luxury Shimla and Manali" },
		{ img: "pkg14.webp", title: "Thrilling Manali & Shimla Honeymoon" },
		{ img: "pkg15.webp", title: "Awesome Himachal Honeymoon Vacay" }
	].map(pkg => ({
		...pkg,
		tags: ["2N Shimla", "3N Manali"],
		priceOld: 22717,
		priceNew: 20000,
		savings: 2582
	}));

	const destinations = [
		{
			img: "des4.webp",
			title: "Mcleodganj",
			description: "Mcleodganj, a vibrant town in Himachal Pradesh, is renowned for its Tibetan culture, scenic beauty, monasteries, and adventure activities like trekking and camping in the hills."
		}
		// Add more destinations here, e.g. { img: "des1.webp", title: "Shimla", description: "..." }
	];

	const features = [
		{ img: "time-management.png", title: "Save Time", text: "Skip browsing multiple websites for packages, quotes, and plans - everything you need is here." },
		{ img: "settings.png", title: "Multiple Options", text: "Get personalized itineraries and recommendations tailored by our expert travel team." },
		{ img: "saving.png", title: "Save Money", text: "Evaluate, negotiate, and choose the best option from a range of available choices." },
		{ img: "trust.png", title: "Trusted Network", text: "We offer authentic Himalayan travel guides and access to 2,000+ trusted hotels." }
	];

	const galleryImages = [
		{ src: "featured.png", alt: "Featured Himachal package" },
		{ src: "gicon.webp", alt: "Go Vacation Trips icon" },
		{ src: "gotravellogo.webp", alt: "Go Vacation Trips logo" },
		{ src: "trust.webp", alt: "Trusted service badge" },
		{ src: "banner.jpg", alt: "Himachal banner" },
		{ src: "activity.webp", alt: "Adventure activity" },
		{ src: "des4.webp", alt: "Destination image" },
		{ src: "gt.webp", alt: "About Go Vacation Trips" },
		{ src: "hotels.webp", alt: "Hotel stay" },
		{ src: "pkg1.webp", alt: "Himachal Retreat package" },
		{ src: "pkg2.webp", alt: "Best of Himachal package" },
		{ src: "pkg3.webp", alt: "Best of Manali package" },
		{ src: "pkg4.webp", alt: "Memorable Himachal package" },
		{ src: "pkg5.webp", alt: "Best of Shimla package" },
		{ src: "saving.png", alt: "Money saving" },
		{ src: "settings.png", alt: "Travel settings" },
		{ src: "sightseeings.webp", alt: "Sightseeing" },
		{ src: "time-management.png", alt: "Time management" },
		{ src: "transfer.webp", alt: "Transport transfer" },
		{ src: "trust.png", alt: "Trusted service" }
	];

	const phone = "+919317120235";
	const whatsappLink = "https://wa.me/919317120235";

	/* ---------------------------------------------------
	   2. RENDER GALLERY IMAGES
	--------------------------------------------------- */
	const galleryRow = document.getElementById("galleryRow");
	if (galleryRow) {
		galleryRow.innerHTML = galleryImages.map(image => `
			<div class="col-6 col-sm-4 col-md-3">
				<img src="${image.src}" alt="${image.alt}" class="img-fluid rounded gallery-img" loading="lazy">
			</div>
		`).join("");
	}

	/* ---------------------------------------------------
	   3. RENDER PACKAGE CARDS
	--------------------------------------------------- */
	const packagesRow = document.getElementById("packagesRow");
	if (packagesRow) {
		packagesRow.innerHTML = packages.map(pkg => `
			<div class="col-12 col-md-6 col-lg-4">
				<div class="card package-card">
					<img src="${pkg.img}" class="package-img" alt="${pkg.title}">
					<div class="card-body d-flex flex-column">
						<h4 class="h5 fw-bold">${pkg.title}</h4>
						<div class="mb-2">
							${pkg.tags.map(tag => `<span class="custom-tour-pill me-1">${tag}</span>`).join("")}
						</div>
						<hr>
						<ul class="amenities mb-2">
							${amenities.map(a => `
								<li class="amenity-card">
									<img src="${a.icon}" alt="${a.label}">
									<span>${a.label}</span>
								</li>
							`).join("")}
						</ul>
						<hr>
						<h6 class="fw-bold">Package Inclusion:</h6>
						<ul class="small text-muted mb-2">
							${inclusions.map(item => `<li>${item}</li>`).join("")}
						</ul>
						<div class="d-flex align-items-baseline flex-wrap gap-2 mb-2">
							<span class="price-old">₹${pkg.priceOld.toLocaleString("en-IN")}</span>
							<span class="price-new">₹${pkg.priceNew.toLocaleString("en-IN")}</span>
							<span class="price-per">per person</span>
							<span class="price-save">Save ₹${pkg.savings.toLocaleString("en-IN")}</span>
						</div>
						<hr>
						<div class="d-flex gap-2 mt-auto">
							<a href="tel:${phone}" class="btn btn-call btn-sm flex-fill">Call now</a>
							<a href="${whatsappLink}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm flex-fill">Whatsapp</a>
							<a href="#contact" class="btn btn-enquiry btn-sm flex-fill">Enquiry</a>
						</div>
					</div>
				</div>
			</div>
		`).join("");
	}

	/* ---------------------------------------------------
	   4. RENDER FEATURE CARDS (Why Choose Us)
	--------------------------------------------------- */
	const whyRow = document.getElementById("whyRow");
	if (whyRow) {
		whyRow.innerHTML = features.map(f => `
			<div class="col-6 col-md-3">
				<div class="feature-card">
					<img src="${f.img}" alt="${f.title}">
					<h6 class="fw-bold">${f.title}</h6>
					<p class="small text-muted mb-0">${f.text}</p>
				</div>
			</div>
		`).join("");
	}

	/* ---------------------------------------------------
	   5. RENDER DESTINATION CARDS
	--------------------------------------------------- */
	const destinationsRow = document.getElementById("destinationsRow");
	if (destinationsRow) {
		destinationsRow.innerHTML = destinations.map(d => `
			<div class="col-12 col-sm-8 col-md-5 col-lg-4">
				<div class="card destination-card h-100">
					<img src="${d.img}" alt="${d.title}">
					<div class="card-body text-center">
						<h4 class="h5 fw-bold">${d.title}</h4>
						<p class="small text-muted">${d.description}</p>
						<hr>
						<div class="d-flex gap-2">
							<a href="tel:${phone}" class="btn btn-call btn-sm flex-fill">Call now</a>
							<a href="${whatsappLink}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm flex-fill">Whatsapp</a>
							<a href="#contact" class="btn btn-enquiry btn-sm flex-fill">Enquiry</a>
						</div>
					</div>
				</div>
			</div>
		`).join("");
	}

	/* ---------------------------------------------------
	   6. CONTACT FORM VALIDATION
	--------------------------------------------------- */
	const form = document.getElementById("enquiryForm");
	const successBox = document.getElementById("formSuccess");

	if (form) {
		form.addEventListener("submit", function (event) {
			event.preventDefault();
			event.stopPropagation();

			if (!form.checkValidity()) {
				form.classList.add("was-validated");
				successBox.classList.add("d-none");
				return;
			}

			// No backend is connected yet, so we just confirm receipt client-side.
			// Replace this block with a fetch() call to your server/API when ready.
			successBox.classList.remove("d-none");
			form.reset();
			form.classList.remove("was-validated");
		});
	}

	/* ---------------------------------------------------
	   7. AUTO-CLOSE MOBILE NAV ON LINK CLICK
	--------------------------------------------------- */
	const navMenu = document.getElementById("navMenu");
	if (navMenu) {
		navMenu.querySelectorAll(".nav-link").forEach(link => {
			link.addEventListener("click", () => {
				const collapse = bootstrap.Collapse.getInstance(navMenu);
				if (collapse) collapse.hide();
			});
		});
	}

	/* ---------------------------------------------------
	   8. BACK-TO-TOP BUTTON
	--------------------------------------------------- */
	const backToTop = document.getElementById("backToTop");
	if (backToTop) {
		window.addEventListener("scroll", () => {
			backToTop.classList.toggle("show", window.scrollY > 400);
		});
		backToTop.addEventListener("click", () => {
			window.scrollTo({ top: 0, behavior: "smooth" });
		});
	}

	/* ---------------------------------------------------
	   9. FOOTER YEAR
	--------------------------------------------------- */
	const yearEl = document.getElementById("year");
	if (yearEl) yearEl.textContent = new Date().getFullYear();

	/* ---------------------------------------------------
	   10. LOGIN / REGISTER FLOW
	--------------------------------------------------- */
	const authForm = document.querySelector(".auth-form");
	if (authForm) {
		const messageBox = document.createElement("div");
		messageBox.className = "mt-3";
		authForm.parentNode.insertBefore(messageBox, authForm.nextSibling);

		const showMessage = (text, type) => {
			messageBox.innerHTML = `<div class="alert alert-${type} mb-0" role="alert">${text}</div>`;
		};

		authForm.addEventListener("submit", function (event) {
			event.preventDefault();
			event.stopPropagation();

			const emailInput = authForm.querySelector('input[type="email"]');
			const passwordInput = authForm.querySelector('input[type="password"]');
			const nameInput = authForm.querySelector('input[type="text"]');
			const email = emailInput ? emailInput.value.trim() : "";
			const password = passwordInput ? passwordInput.value.trim() : "";
			const name = nameInput ? nameInput.value.trim() : "";

			if (!email || !password || (authForm.dataset.authType === "register" && !name)) {
				showMessage("Please fill in all required fields.", "danger");
				return;
			}

			if (password.length < 6) {
				showMessage("Password must be at least 6 characters long.", "danger");
				return;
			}

			let users = [];
			try {
				users = JSON.parse(localStorage.getItem("goVacationUsers") || "[]");
			} catch (error) {
				users = [];
			}

			if (authForm.dataset.authType === "register") {
				const existingUser = users.find(user => user.email.toLowerCase() === email.toLowerCase());
				if (existingUser) {
					showMessage("An account with this email already exists.", "danger");
					return;
				}

				users.push({ name, email, password });
				localStorage.setItem("goVacationUsers", JSON.stringify(users));
				showMessage("Registration successful! Redirecting to login...", "success");
				setTimeout(() => {
					window.location.href = "login.html";
				}, 1200);
				return;
			}

			const matchedUser = users.find(user => user.email.toLowerCase() === email.toLowerCase() && user.password === password);
			if (matchedUser) {
				localStorage.setItem("goVacationLoggedIn", JSON.stringify({ name: matchedUser.name, email: matchedUser.email }));
				showMessage("Login successful! Redirecting to home...", "success");
				setTimeout(() => {
					window.location.href = "index.html";
				}, 1200);
			} else {
				showMessage("Invalid email or password. Please try again.", "danger");
			}
		});
	}

});
