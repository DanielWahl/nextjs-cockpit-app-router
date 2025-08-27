"use client";
import React, { FC, useEffect, useState, useRef } from "react";
import { IWelcomeModal } from "@/types/types";
import useLocalStorage from "@/hooks/useLocalStorage";
import { TabDiv } from "@/components/atoms/TabDiv/TabDiv";

interface IProps {
	data: IWelcomeModal;
}

const WelcomeModal: FC<IProps> = ({ data }) => {
	const dialogRef = useRef<HTMLDialogElement>(null);
	//const [isOpen, setOpen] = useState(true);
	const [isOpen, setOpen] = useLocalStorage("welcomeModal", true);

	useEffect(() => {
		if (dialogRef.current?.open && !isOpen) {
			dialogRef.current?.close();
		} else if (!dialogRef.current?.open && isOpen) {
			dialogRef.current?.showModal();
		}
	}, [isOpen]);

	useEffect(() => {
		const handleDialogClose = (event: Event) => {
			if (event.target === dialogRef.current) {
				setOpen(false);
			}
		};

		const dialogElement = dialogRef.current;
		if (dialogElement) {
			dialogElement.addEventListener("close", handleDialogClose);
		}

		return () => {
			if (dialogElement) {
				dialogElement.removeEventListener("close", handleDialogClose);
			}
		};
	}, [setOpen]);

	if (!data) return null;

	return (
		<dialog ref={dialogRef} className="welcomeModal__modal">
			<div className="welcomeModal__content">
				<button
					className="welcomeModal__closer"
					onClick={() => setOpen(false)}
					aria-label="Close Welcome Modal"
				>
					&times;
				</button>
				<div
					className="welcomeModal__inner align--left"
					dangerouslySetInnerHTML={{ __html: data?.text }}
				/>
			</div>
		</dialog>
	);
};

export default WelcomeModal;
