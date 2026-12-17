import * as React from "react";
import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Loader2,
  AlertCircle,
  Check,
} from "lucide-react";
import * as SeparatorPrimitive from "@radix-ui/react-separator";
import * as d3 from "d3";
import { feature } from "topojson-client";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { submitAppointment } from "@/lib/submitAppointment";

const smoothEase = [0.25, 0.1, 0.25, 1];

// Clinic contact channels
const CONTACT_LINKS = [
  {
    icon: Phone,
    label: "+91 97474 05236",
    href: "tel:+919747405236",
  },
  {
    icon: Mail,
    label: "whitedentalfayaz@gmail.com",
    href: "mailto:whitedentalfayaz@gmail.com",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp us",
    href: "https://wa.me/919747405236?text=Hello%20White%20Dental%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment.",
  },
];

const INITIAL_FORM = {
  n: "",
  p: "",
  b: "",
  t: "",
  d: "",
  time: "",
  m: "",
  consent: false,
};

const cityCoordinates = {
  "san francisco": [37.7749, -122.4194],
  "new york": [40.7128, -74.006],
  london: [51.5074, -0.1278],
  tokyo: [35.6762, 139.6503],
  paris: [48.8566, 2.3522],
  moscow: [55.7558, 37.6176],
  dubai: [25.2048, 55.2708],
  singapore: [1.3521, 103.8198],
  sydney: [-33.8688, 151.2093],
  mumbai: [19.076, 72.8777],
  "los angeles": [34.0522, -118.2437],
  chicago: [41.8781, -87.6298],
};

function orthographicRaw(x, y) {
  const cosy = Math.cos(y);
  return [cosy * Math.sin(x), Math.sin(y)];
}

function equirectangularRaw(lambda, phi) {
  return [lambda, phi];
}

function interpolateProjection(raw0, raw1) {
  let t = 0;

  const createRawProjection = (alpha) => {
    return (lambda, phi) => {
      const [x0, y0] = raw0(lambda, phi);
      const [x1, y1] = raw1(lambda, phi);
      return [x0 + alpha * (x1 - x0), y0 + alpha * (y1 - y0)];
    };
  };

  const projection = d3.geoProjection(createRawProjection(t));

  const alphaMethod = (value) => {
    if (value !== undefined) {
      t = +value;
      const newProjection = d3.geoProjection(createRawProjection(t));

      if (projection.scale()) newProjection.scale(projection.scale());
      if (projection.translate()) newProjection.translate(projection.translate());
      if (projection.rotate()) newProjection.rotate(projection.rotate());
      if (projection.precision()) newProjection.precision(projection.precision());

      newProjection.alpha = alphaMethod;
      return newProjection;
    }
    return t;
  };

  projection.alpha = alphaMethod;
  return projection;
}

function GlobeWireframe({
  width,
  height,
  className = "aspect-square w-full max-w-150",
  strokeColor = "currentColor",
  strokeWidth = 1.0,
  graticuleColor = "currentColor",
  graticuleOpacity = 0.2,
  sphereOutlineColor = "currentColor",
  sphereOutlineWidth = 1,
  autoRotate = true,
  autoRotateSpeed = 0.5,
  rotateToLocation,
  rotateCities = [],
  rotationSpeed = 3000,
  initialRotation = [0, 0],
  enableInteraction = true,
  showGraticule = true,
  startAsGlobe = true,
  countryFillColor,
  countryHoverColor,
  variant = "wireframe",
  scale = 1,
  backgroundColor,
}) {
  const svgRef = useRef(null);
  const containerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [worldData, setWorldData] = useState([]);
  const [rotation, setRotation] = useState(initialRotation);
  const [lastMouse, setLastMouse] = useState([0, 0]);
  const [isVisible, setIsVisible] = useState(false);
  const [currentCityIndex, setCurrentCityIndex] = useState(0);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const resizeObserver = useRef(null);
  const rotationInterval = useRef(null);
  const rotationAnimFrame = useRef(null);
  const rotationStartTime = useRef(null);
  const rotationFrom = useRef([0, 0]);
  const rotationTo = useRef([0, 0]);
  const animationFrame = useRef(null);
  const rotationRef = useRef(rotation);
  const lastRotateTime = useRef(0);
  const progress = startAsGlobe ? 0 : 100;

  useEffect(() => {
    rotationRef.current = rotation;
  }, [rotation]);

  const useResponsive = !width && !height;
  const finalWidth = useResponsive ? dimensions.width : width || 800;
  const finalHeight = useResponsive ? dimensions.height : height || 500;

  const defaultStrokeColor = strokeColor || "currentColor";
  const defaultGraticuleColor = graticuleColor || "currentColor";
  const defaultSphereOutlineColor = sphereOutlineColor || "currentColor";
  const defaultCountryFillColor =
    countryFillColor || (variant === "solid" ? "currentColor" : "none");
  const defaultBackgroundColor = backgroundColor || "transparent";

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;

    const updateDimensions = () => {
      if (container && useResponsive) {
        // Fit the square globe inside the container in both dimensions
        const w = container.offsetWidth || 300;
        const h = container.offsetHeight || w;
        const size = Math.max(120, Math.min(w, h));
        setDimensions({ width: size, height: size });
      }
    };

    updateDimensions();

    if (useResponsive) {
      resizeObserver.current = new ResizeObserver(updateDimensions);
      resizeObserver.current.observe(container);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 },
    );

    observer.observe(container);

    return () => {
      if (resizeObserver.current) {
        resizeObserver.current.disconnect();
      }
      observer.unobserve(container);
    };
  }, [useResponsive]);

  useEffect(() => {
    const loadWorldData = async () => {
      try {
        const response = await fetch(
          "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json",
        );
        const world = await response.json();
        const countries = feature(world, world.objects.countries).features;
        setWorldData(countries);
      } catch {
        const fallbackData = [
          {
            type: "Feature",
            geometry: {
              type: "Polygon",
              coordinates: [
                [
                  [-180, -90],
                  [180, -90],
                  [180, 90],
                  [-180, 90],
                  [-180, -90],
                ],
              ],
            },
            properties: {},
          },
        ];
        setWorldData(fallbackData);
      }
    };
    loadWorldData();
  }, []);

  useEffect(() => {
    if (!autoRotate || !isVisible || isDragging || rotateCities.length > 0) {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
        animationFrame.current = null;
      }
      return;
    }

    // Throttled to ~30fps for smooth, light redraws of the SVG paths
    const rotate = (time) => {
      if (!lastRotateTime.current) lastRotateTime.current = time;
      const dt = time - lastRotateTime.current;
      if (dt >= 33) {
        lastRotateTime.current = time;
        setRotation((prev) => [
          (prev[0] + autoRotateSpeed * (dt / 16.67)) % 360,
          prev[1],
        ]);
      }
      animationFrame.current = requestAnimationFrame(rotate);
    };

    animationFrame.current = requestAnimationFrame(rotate);

    return () => {
      lastRotateTime.current = 0;
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, [autoRotate, autoRotateSpeed, isVisible, isDragging, rotateCities.length]);

  const animateRotationTo = useCallback((target, duration = 1200) => {
    if (rotationAnimFrame.current) {
      cancelAnimationFrame(rotationAnimFrame.current);
    }

    rotationFrom.current = rotationRef.current;
    rotationTo.current = target;
    rotationStartTime.current = performance.now();

    const animate = (time) => {
      const elapsed = time - (rotationStartTime.current || 0);
      const t = Math.min(elapsed / duration, 1);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

      const lon =
        rotationFrom.current[0] +
        (rotationTo.current[0] - rotationFrom.current[0]) * eased;
      const lat =
        rotationFrom.current[1] +
        (rotationTo.current[1] - rotationFrom.current[1]) * eased;

      setRotation([lon, lat]);

      if (t < 1) {
        rotationAnimFrame.current = requestAnimationFrame(animate);
      }
    };

    rotationAnimFrame.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    if (rotateCities.length === 0 || !isVisible) return;

    const rotateToNextCity = () => {
      const nextIndex = (currentCityIndex + 1) % rotateCities.length;
      const city = rotateCities[nextIndex].toLowerCase();
      const coordinates = cityCoordinates[city];

      if (coordinates) {
        animateRotationTo(
          [-coordinates[1], -coordinates[0]],
          rotationSpeed * 0.6,
        );
        setCurrentCityIndex(nextIndex);
      }
    };

    const city = rotateCities[currentCityIndex].toLowerCase();
    const coordinates = cityCoordinates[city];

    if (coordinates) {
      animateRotationTo(
        [-coordinates[1], -coordinates[0]],
        rotationSpeed * 0.6,
      );
    }

    rotationInterval.current = setInterval(rotateToNextCity, rotationSpeed);

    return () => {
      if (rotationInterval.current) clearInterval(rotationInterval.current);
    };
  }, [rotateCities, currentCityIndex, rotationSpeed, isVisible, animateRotationTo]);

  useEffect(() => {
    if (!rotateToLocation) return;

    let coordinates;
    if (typeof rotateToLocation === "string") {
      const city = rotateToLocation.toLowerCase();
      coordinates = cityCoordinates[city] || [0, 0];
    } else {
      coordinates = rotateToLocation;
    }

    const id = requestAnimationFrame(() => {
      setRotation([-coordinates[1], -coordinates[0]]);
    });
    return () => cancelAnimationFrame(id);
  }, [rotateToLocation]);

  const handleMouseDown = (event) => {
    if (!enableInteraction) return;
    setIsDragging(true);
    const rect = svgRef.current?.getBoundingClientRect();
    if (rect) {
      setLastMouse([event.clientX - rect.left, event.clientY - rect.top]);
    }
  };

  const handleMouseMove = (event) => {
    if (!isDragging || !enableInteraction) return;
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;

    const currentMouse = [event.clientX - rect.left, event.clientY - rect.top];
    const dx = currentMouse[0] - lastMouse[0];
    const dy = currentMouse[1] - lastMouse[1];

    const t = progress / 100;
    let sensitivity;

    if (variant === "wireframe") {
      sensitivity = t < 0.5 ? 0.5 : 0.25;
    } else {
      sensitivity = 0.5;
    }

    setRotation((prev) => [
      prev[0] + dx * sensitivity,
      Math.max(-90, Math.min(90, prev[1] - dy * sensitivity)),
    ]);

    setLastMouse(currentMouse);
  };

  const handleMouseUp = () => setIsDragging(false);
  const handleMouseLeave = () => setIsDragging(false);

  useEffect(() => {
    if (!svgRef.current || worldData.length === 0 || !isVisible) return;
    if (useResponsive && dimensions.width === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    let finalCountryFill = "none";
    let finalStrokeWidth = strokeWidth;
    let finalOpacity = 1.0;
    let renderGraticule = showGraticule;
    let finalGraticuleOpacity = graticuleOpacity;
    let finalSphereOutlineWidth = sphereOutlineWidth;

    if (variant === "wireframe") {
      finalCountryFill = "none";
      finalStrokeWidth = strokeWidth;
      finalOpacity = 1.0;
      renderGraticule = showGraticule;
      finalGraticuleOpacity = graticuleOpacity;
      finalSphereOutlineWidth = sphereOutlineWidth;
    } else if (variant === "wireframesolid") {
      finalCountryFill = "none";
      finalStrokeWidth = strokeWidth;
      finalOpacity = 1.0;
      renderGraticule = false;
      finalGraticuleOpacity = 0;
      finalSphereOutlineWidth = 1.5;
    } else if (variant === "solid") {
      finalCountryFill = defaultCountryFillColor;
      finalStrokeWidth = strokeWidth * 0.5;
      finalOpacity = 0.3;
      renderGraticule = false;
      finalGraticuleOpacity = 0;
      finalSphereOutlineWidth = 1.5;
    }

    if (defaultBackgroundColor !== "transparent") {
      const radius = (Math.min(finalWidth, finalHeight) / 2) * scale * 0.9;
      svg
        .append("circle")
        .attr("cx", finalWidth / 2)
        .attr("cy", finalHeight / 2)
        .attr("r", radius)
        .attr("fill", defaultBackgroundColor);
    }

    let projection;
    const path = d3.geoPath();

    if (variant === "wireframe") {
      const t = progress / 100;
      const alpha = Math.pow(t, 0.5);

      const baseScale = Math.min(finalWidth, finalHeight) / 2;
      const scaleRange = d3
        .scaleLinear()
        .domain([0, 1])
        .range([baseScale * 0.9 * scale, baseScale * 0.54 * scale]);
      const baseRotate = d3.scaleLinear().domain([0, 1]).range([0, 0]);

      projection = interpolateProjection(orthographicRaw, equirectangularRaw)
        .scale(scaleRange(alpha))
        .translate([finalWidth / 2, finalHeight / 2])
        .rotate([baseRotate(alpha) + rotation[0], rotation[1]])
        .precision(0.1);

      projection.alpha(alpha);
      path.projection(projection);
    } else {
      projection = d3
        .geoOrthographic()
        .scale((Math.min(finalWidth, finalHeight) / 2) * scale * 0.9)
        .translate([finalWidth / 2, finalHeight / 2])
        .rotate([rotation[0], rotation[1]])
        .precision(0.1);

      path.projection(projection);
    }

    if (renderGraticule && finalGraticuleOpacity > 0) {
      try {
        const graticule = d3.geoGraticule();
        const graticulePath = path(graticule());
        if (graticulePath) {
          svg
            .append("path")
            .datum(graticule())
            .attr("d", graticulePath)
            .attr("fill", "none")
            .attr("stroke", defaultGraticuleColor)
            .attr("stroke-width", 1)
            .attr("opacity", finalGraticuleOpacity);
        }
      } catch {
        /* noop */
      }
    }

    svg
      .selectAll(".country")
      .data(worldData)
      .enter()
      .append("path")
      .attr("class", "country")
      .attr("d", (d) => {
        try {
          const pathString = path(d);
          if (!pathString) return "";
          if (
            typeof pathString === "string" &&
            (pathString.includes("NaN") || pathString.includes("Infinity"))
          ) {
            return "";
          }
          return pathString;
        } catch {
          return "";
        }
      })
      .attr("fill", finalCountryFill)
      .attr("stroke", defaultStrokeColor)
      .attr("stroke-width", finalStrokeWidth)
      .attr("opacity", finalOpacity)
      .style("visibility", function () {
        const pathData = d3.select(this).attr("d");
        return pathData && pathData.length > 0 && !pathData.includes("NaN")
          ? "visible"
          : "hidden";
      })
      .on("mouseenter", function () {
        if (countryHoverColor && variant === "solid") {
          d3.select(this).attr("fill", countryHoverColor);
        }
      })
      .on("mouseleave", function () {
        if (variant === "solid") {
          d3.select(this).attr("fill", finalCountryFill);
        }
      });

    try {
      const sphereOutline = path({ type: "Sphere" });
      if (sphereOutline) {
        svg
          .append("path")
          .datum({ type: "Sphere" })
          .attr("d", sphereOutline)
          .attr("fill", "none")
          .attr("stroke", defaultSphereOutlineColor)
          .attr("stroke-width", finalSphereOutlineWidth)
          .attr("opacity", variant === "wireframe" ? 1.0 : 0.8);
      }
    } catch {
      /* noop */
    }
  }, [
    worldData,
    progress,
    rotation,
    isVisible,
    finalWidth,
    finalHeight,
    defaultStrokeColor,
    strokeWidth,
    defaultGraticuleColor,
    graticuleOpacity,
    defaultSphereOutlineColor,
    sphereOutlineWidth,
    showGraticule,
    defaultCountryFillColor,
    countryHoverColor,
    variant,
    scale,
    defaultBackgroundColor,
    useResponsive,
    dimensions.width,
  ]);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <svg
        ref={svgRef}
        width={finalWidth}
        height={finalHeight}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        viewBox={`0 0 ${finalWidth || 1} ${finalHeight || 1}`}
        className="max-w-full"
        style={{
          cursor: enableInteraction
            ? isDragging
              ? "grabbing"
              : "grab"
            : "default",
          opacity: useResponsive ? (dimensions.width > 0 ? 1 : 0) : 1,
          transition: "opacity 0.8s ease",
        }}
      />
    </div>
  );
}

const FormDots = React.forwardRef(
  ({ className, orientation = "horizontal", decorative = true, ...props }, ref) => {
    const isHorizontal = orientation === "horizontal";
    return (
      <SeparatorPrimitive.Root
        ref={ref}
        decorative={decorative}
        orientation={orientation}
        className={cn(
          "shrink-0 flex items-center justify-center overflow-hidden",
          isHorizontal ? "w-full" : "h-full",
          className,
        )}
        {...props}
      >
        <div
          className={cn("relative", isHorizontal ? "w-full h-4" : "h-full w-4")}
        >
          <div
            className="absolute inset-0 bg-repeat text-current"
            style={{
              backgroundImage:
                "radial-gradient(circle, currentColor 0.8px, transparent 0.8px)",
              backgroundSize: isHorizontal ? "6px 100%" : "100% 6px",
              maskImage: isHorizontal
                ? "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)"
                : "linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)",
            }}
          />
        </div>
      </SeparatorPrimitive.Root>
    );
  },
);
FormDots.displayName = "FormDots";

const inputCls =
  "w-full bg-white/55 border border-white/80 rounded-xl px-4 py-2.5 text-[13.5px] text-[#1a1b1e] placeholder:text-[#8f9299] outline-none shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md focus:bg-white/85 focus:border-[#1a1b1e]/60 focus:ring-2 focus:ring-[#1a1b1e]/10 transition-all duration-200 min-h-[44px]";
const labelCls =
  "text-[10px] font-semibold tracking-[0.2em] uppercase text-[#5f6368]";
const glassDark = "glass-card-dark";
const glassLight = "glass-card-light";

export default function ContactWithGlobe({
  title = "Let's take care of your smile.",
  subtitle = "Get in Touch",
  description = "Have questions or ready to book? Our team is here to help you take the next step towards better dental care.",
  className,
}) {
  const reduce = useReducedMotion();

  // Subtle 3D tilt so the form card feels lifted above the background
  const tiltX = useSpring(0, { stiffness: 170, damping: 20, mass: 0.6 });
  const tiltY = useSpring(0, { stiffness: 170, damping: 20, mass: 0.6 });
  const handleCardMove = (e) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltY.set(px * 7);
    tiltX.set(-py * 7);
  };
  const handleCardLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const [form, setForm] = useState(INITIAL_FORM);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [e.target.name]: value }));
    setStatus(null);
  };

  const whatsappUrl = () => {
    let msg =
      "Hello%20White%20Dental%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment.";
    msg += "%0AName%3A%20" + encodeURIComponent(form.n);
    msg += "%0APhone%3A%20" + encodeURIComponent(form.p);
    if (form.b) msg += "%0ABranch%3A%20" + encodeURIComponent(form.b);
    if (form.t) msg += "%0ATreatment%3A%20" + encodeURIComponent(form.t);
    if (form.d) msg += "%0APreferred%20Date%3A%20" + form.d;
    if (form.time) msg += "%0APreferred%20Time%3A%20" + encodeURIComponent(form.time);
    if (form.m) msg += "%0AMessage%3A%20" + encodeURIComponent(form.m);
    return "https://wa.me/919747405236?text=" + msg;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);
    setError("");
    const honeypot = e.target.querySelector('input[name="botcheck"]');
    let result;
    try {
      result = await submitAppointment({
        name: form.n.trim(),
        phone: form.p.trim(),
        branch: form.b,
        treatment: form.t,
        date: form.d,
        time: form.time,
        message: form.m.trim(),
        botcheck: honeypot ? honeypot.checked : false,
      });
    } catch {
      result = { ok: false, error: "Sorry, something went wrong. Please try again." };
    }
    setSending(false);
    if (result.ok) {
      setStatus("success");
      setForm(INITIAL_FORM);
    } else {
      setStatus("error");
      setError(result.error || "Sorry, something went wrong. Please try again.");
    }
  };

  const revealProps = (delay = 0, y = 18) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.8, delay, ease: smoothEase },
        };

  const titleWords = String(title).trim().split(/\s+/);
  const lastWord = titleWords.pop();

  return (
    <section
      className={cn("relative w-full overflow-hidden py-14 sm:py-20 lg:py-24", className)}
      style={{
        background:
          "linear-gradient(140deg, #faf9f6 0%, #efede8 45%, #e6e3db 100%)",
      }}
    >
      {/* Soft ambient light blobs behind the glass panels */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 w-[520px] h-[520px] rounded-full blur-3xl opacity-70"
        style={{
          background:
            "radial-gradient(circle at 35% 35%, rgba(26,27,30,0.20) 0%, rgba(26,27,30,0.04) 45%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-28 w-[560px] h-[560px] rounded-full blur-3xl opacity-80"
        style={{
          background:
            "radial-gradient(circle at 60% 40%, rgba(180,154,114,0.26) 0%, rgba(180,154,114,0.06) 45%, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 w-[680px] h-[680px] rounded-full blur-3xl opacity-70"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.85) 0%, transparent 62%)",
        }}
      />
      {/* Extra colour depth behind the translucent cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-[42%] w-[440px] h-[440px] rounded-full blur-3xl opacity-70"
        style={{
          background:
            "radial-gradient(circle at 45% 45%, rgba(66,69,75,0.45) 0%, rgba(66,69,75,0.08) 48%, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] top-[28%] w-[380px] h-[380px] rounded-full blur-3xl opacity-75"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(190,165,126,0.42) 0%, rgba(190,165,126,0.08) 50%, transparent 74%)",
        }}
      />
      {/* Cool pastel glow behind the floating form card (glassmorphic tint) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] top-[36%] w-[460px] h-[460px] rounded-full blur-3xl opacity-80"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(160,214,226,0.55) 0%, rgba(160,214,226,0.12) 48%, transparent 74%)",
        }}
      />
      {/* Faint editorial grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(26,27,30,0.05) 1px, transparent 1px)",
          backgroundSize: "calc(100% / 6) 100%",
        }}
      />

      <div className="relative mx-auto w-[min(1240px,92%)]">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-10 sm:mb-14">
          <motion.span
            {...revealProps(0, -10)}
            className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/55 backdrop-blur-xl px-4 py-2 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#33353a] shadow-[0_10px_30px_rgba(20,21,24,0.06),inset_0_1px_0_rgba(255,255,255,0.9)]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#1a1b1e]" aria-hidden="true" />
            {subtitle}
          </motion.span>

          <motion.h2
            {...revealProps(0.08, 14)}
            className="text-[length:clamp(32px,4.6vw,60px)] leading-[1.03] tracking-[-0.035em] font-medium text-[#1a1b1e] m-0"
          >
            {titleWords.join(" ")}{" "}
            <span className="font-serif italic font-normal">{lastWord}</span>
          </motion.h2>

          <motion.p
            {...revealProps(0.16, 14)}
            className="text-[14px] sm:text-[15px] leading-[1.8] text-[#63666c] max-w-[500px] m-0"
          >
            {description}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] gap-8 lg:gap-14 max-w-[1120px] mx-auto items-start">
          {/* Left — contact channels + globe */}
          <motion.div
            {...revealProps(0.12, 24)}
            className={`${glassDark} flex flex-col gap-6 min-w-0 p-6 sm:p-8`}
          >
            <div className="flex flex-col gap-1.5">
              <h3 className="text-[20px] font-medium tracking-[-0.02em] text-white m-0">
                Get in touch
              </h3>
              <p className="text-[13.5px] text-white/55 leading-[1.75] max-w-[320px] m-0">
                Reach out via any channel below. We typically reply within one business day.
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              {CONTACT_LINKS.map(({ icon: Icon, label, href }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  {...(reduce
                    ? {}
                    : {
                        initial: { opacity: 0, x: -12 },
                        whileInView: { opacity: 1, x: 0 },
                        viewport: { once: true },
                        transition: { duration: 0.5, delay: 0.15 + i * 0.08, ease: smoothEase },
                      })}
                  className="group flex items-center gap-3 w-full rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-xl px-4 py-3 text-[13.5px] font-medium text-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] transition-all duration-300 hover:bg-white/[0.14] hover:border-white/30 hover:text-white hover:-translate-y-0.5"
                >
                  <span className="w-9 h-9 rounded-xl bg-white/[0.12] border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] group-hover:bg-white group-hover:border-white flex items-center justify-center shrink-0 transition-all duration-300">
                    <Icon className="w-4 h-4 text-white/80 group-hover:text-[#1a1b1e] transition-colors duration-300" />
                  </span>
                  <span className="min-w-0 break-all">{label}</span>
                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="ml-auto flex-shrink-0 text-white/30 transition-all duration-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </motion.a>
              ))}
              <div className="flex items-center gap-3 w-full rounded-2xl border border-white/12 bg-white/[0.05] backdrop-blur-xl px-4 py-3 text-[13.5px] font-medium text-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                <span className="w-9 h-9 rounded-xl bg-white/[0.10] border border-white/12 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-white/75" />
                </span>
                Manacaud &amp; Kamaleshwaram, Thiruvananthapuram
              </div>
            </div>

            {/* Glassy translucent globe panel */}
            <div className="relative overflow-hidden rounded-[22px] border border-white/15 bg-black/25 backdrop-blur-2xl h-60 sm:h-72 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_24px_60px_rgba(10,11,13,0.22)]">
              <div
                className="absolute inset-0 pointer-events-none opacity-70"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 38%, rgba(255,255,255,0.14) 0%, transparent 62%)",
                }}
                aria-hidden="true"
              />
              <div
                className="absolute -top-16 -left-10 w-56 h-36 rounded-full bg-white/10 blur-3xl rotate-[-18deg]"
                aria-hidden="true"
              />
              <GlobeWireframe
                className="absolute inset-0 w-full h-full flex items-center justify-center"
                variant="wireframesolid"
                autoRotate
                autoRotateSpeed={0.4}
                strokeColor="#ffffff"
                strokeWidth={0.55}
                graticuleColor="#ffffff"
                graticuleOpacity={0.12}
                sphereOutlineColor="#ffffff"
                enableInteraction={false}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(to_top,rgba(14,15,18,0.7)_10%,transparent)]" />
              <div className="absolute left-4 bottom-4 flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-white/60">
                <span className="w-1.5 h-1.5 rounded-full bg-white/80 animate-pulse" aria-hidden="true" />
                Thiruvananthapuram · Kerala
              </div>
            </div>
          </motion.div>

          {/* Right — floating 3D glassmorphic booking card */}
          <motion.div {...revealProps(0.2, 24)} className="min-w-0 relative">
            {/* Pastel glow showing through the card */}
            <div aria-hidden="true" className="pointer-events-none absolute -inset-6 sm:-inset-8 -z-10">
              <div className="absolute -right-4 bottom-0 w-64 h-64 rounded-full bg-[#b8e4ee]/70 blur-3xl" />
              <div className="absolute -left-6 top-0 w-48 h-48 rounded-full bg-[#f0dfc8]/70 blur-3xl" />
            </div>
            {/* Soft floor shadow — makes the card feel lifted above the background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-8 right-8 -bottom-5 h-10 rounded-[50%] bg-[#1a1b1e]/30 blur-2xl"
            />

            <motion.div
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              style={{
                rotateX: tiltX,
                rotateY: tiltY,
                transformPerspective: 1200,
                transformStyle: "preserve-3d",
              }}
              className={`${glassLight} relative z-10 p-6 sm:p-8 lg:p-9 flex flex-col gap-5 will-change-transform`}
            >
              <div>
                <h3 className="text-[19px] sm:text-[21px] font-medium tracking-[-0.02em] text-[#1a1b1e] mb-1 m-0">
                  Request an appointment
                </h3>
                <p className="text-[13px] text-[#5c6066] leading-[1.6] m-0">
                  Fill in your details below and our team will contact you to confirm your appointment.
                </p>
              </div>

              <FormDots className="text-[#8f9aa0]" />

              <form className="grid grid-cols-1 sm:grid-cols-2 gap-4" onSubmit={handleSubmit}>
                <label className="sm:col-span-2 flex flex-col gap-2">
                  <span className={labelCls}>Full Name *</span>
                  <input
                    name="n"
                    required
                    placeholder="Your full name"
                    value={form.n}
                    onChange={handleChange}
                    className={inputCls}
                    autoComplete="name"
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className={labelCls}>Phone Number *</span>
                  <input
                    name="p"
                    type="tel"
                    required
                    placeholder="Mobile number"
                    value={form.p}
                    onChange={handleChange}
                    className={inputCls}
                    autoComplete="tel"
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className={labelCls}>Preferred Branch</span>
                  <select name="b" value={form.b} onChange={handleChange} className={inputCls}>
                    <option value="">Select branch</option>
                    <option>Manacaud</option>
                    <option>Kamaleshwaram</option>
                  </select>
                </label>

                <label className="sm:col-span-2 flex flex-col gap-2">
                  <span className={labelCls}>Treatment Needed</span>
                  <select name="t" value={form.t} onChange={handleChange} className={inputCls}>
                    <option value="">Select treatment…</option>
                    <option>Root Canal Treatment</option>
                    <option>Dental Implants</option>
                    <option>Clear Aligners</option>
                    <option>Teeth Whitening</option>
                    <option>Crowns &amp; Bridges</option>
                    <option>Braces &amp; Orthodontics</option>
                    <option>General Check-up</option>
                    <option>Other</option>
                  </select>
                </label>

                <label className="flex flex-col gap-2">
                  <span className={labelCls}>Preferred Date</span>
                  <input
                    name="d"
                    type="date"
                    value={form.d}
                    onChange={handleChange}
                    className={inputCls}
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className={labelCls}>Preferred Time</span>
                  <select name="time" value={form.time} onChange={handleChange} className={inputCls}>
                    <option value="">Any time</option>
                    <option>Morning</option>
                    <option>Afternoon</option>
                    <option>Evening</option>
                  </select>
                </label>

                <label className="sm:col-span-2 flex flex-col gap-2">
                  <span className={labelCls}>Message (optional)</span>
                  <textarea
                    name="m"
                    rows={3}
                    placeholder="Describe your concern or any questions you have"
                    value={form.m}
                    onChange={handleChange}
                    className={`${inputCls} resize-y min-h-[92px] py-3`}
                  />
                </label>

                {/* Honeypot — hidden from real users */}
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <label className="sm:col-span-2 flex items-start gap-2.5 text-[12.5px] leading-[1.65] text-[#33353a] cursor-pointer">
                  <input
                    type="checkbox"
                    name="consent"
                    required
                    checked={form.consent}
                    onChange={handleChange}
                    className="mt-0.5 w-4 h-4 accent-[#1a1b1e] flex-shrink-0"
                  />
                  <span>
                    I agree to be contacted about my appointment, as described in our{" "}
                    <Link to="/privacy" className="text-[#1a1b1e] font-semibold underline underline-offset-2">
                      privacy policy
                    </Link>.
                  </span>
                </label>

                {status === "success" && (
                  <p
                    role="status"
                    className="sm:col-span-2 m-0 flex items-center gap-2 rounded-xl border border-white/80 bg-white/70 backdrop-blur-xl px-4 py-3 text-[13px] font-semibold text-[#1a1b1e]"
                  >
                    <Check size={16} strokeWidth={2.5} className="flex-shrink-0" aria-hidden="true" />
                    Thank you, we'll contact you shortly.
                  </p>
                )}

                {status === "error" && (
                  <div
                    role="alert"
                    className="sm:col-span-2 rounded-xl border border-[#dcc5bf] bg-[#f9f0ed]/80 backdrop-blur-xl px-4 py-3.5"
                  >
                    <p className="m-0 flex items-center gap-2 text-[13px] font-semibold text-[#8a4a3d]">
                      <AlertCircle size={16} strokeWidth={2} className="flex-shrink-0" aria-hidden="true" />
                      {error}
                    </p>
                    <p className="m-0 mt-1.5 text-[12px] text-[#9a6356]">Or reach us instantly:</p>
                    <Button asChild variant="secondary" size="sm" className="mt-2.5">
                      <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                        Book on WhatsApp <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    </Button>
                  </div>
                )}

                <div className="sm:col-span-2">
                  <Button type="submit" variant="primary" className="w-full min-h-[50px]" disabled={sending}>
                    {sending ? (
                      <>
                        <Loader2 size={16} strokeWidth={2} className="animate-spin" aria-hidden="true" /> Sending…
                      </>
                    ) : (
                      <>
                        Request Appointment <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                      </>
                    )}
                  </Button>
                </div>

                <p className="sm:col-span-2 text-[11px] text-[#7a7d83] text-center m-0">
                  Submitting this form does not confirm an appointment. 
                </p>
              </form>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
