import React, { FC, useState, useEffect, useRef } from "react";
interface Props {}

const MouseTrailer: FC<Props> = ({}) => {
    const trailerRef = useRef<HTMLDivElement>(null);

    const getPositions = (e: MouseEvent) => {
        if (trailerRef && trailerRef.current) {
            let offsetWidth = trailerRef.current.offsetWidth;
            let offsetHeight = trailerRef.current.offsetHeight;
            const x = e.clientX - offsetWidth / 2;
            const y = e.clientY - offsetHeight / 2;
            return { x, y };
        }
        return { x: 0, y: 0 };
    };

    const mouseMoveAction = (e: MouseEvent, animate = true) => {
        if (trailerRef && trailerRef.current) {
            const pos = getPositions(e);
            let target = e.target as Element;

            const interacting =
                target.closest("a, summary, button, input, .interactive") !==
                null;

            if (animate) {
                let hoverColor = "rgba(255,255,255,0.1)";
                const keyframes = {
                    transform: `translate(${pos.x}px, ${pos.y}px) scale(${
                        e.buttons !== 0 ? 1.5 : interacting ? 3 : 1
                    })`,
                    background: interacting ? hoverColor : "transparent",
                    borderColor: interacting ? hoverColor : "white",
                };

                trailerRef.current.animate(keyframes, {
                    duration: 800,
                    fill: "forwards",
                });
            } else {
                trailerRef.current.style.transform = `translate(${pos.x}px, ${
                    pos.y
                }px) scale(${e.buttons !== 0 || interacting ? 1.5 : 1})`;
            }
        }
    };

    const mouseClickAction = async (e: MouseEvent, enter = true) => {
        if (trailerRef && trailerRef.current) {
            const pos = getPositions(e);

            const keyframes = {
                transform: `translate(${pos.x}px, ${pos.y}px) scale(${
                    enter ? 1.5 : 1
                })`,
            };

            trailerRef.current.animate(keyframes, {
                duration: 100,
                fill: "forwards",
            });
        }
    };

    useEffect(() => {
        if (window) {
            window.onmousemove = mouseMoveAction;
            window.onmousedown = (e) => mouseClickAction(e, true);
            window.onmouseup = (e) => mouseClickAction(e, false);
        }
        return () => {
            if (window) {
                window.onmousemove = null;
                window.onmousedown = null;
                window.onmouseup = null;
            }
        };
    }, []);

    return <div id="mouseTrailer" ref={trailerRef}></div>;
};

export default MouseTrailer;
