"use client";

import { cn } from "@/lib/utils";
import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { useEffect, useRef } from "react";

interface ModalRendererProps {
	zindex?: number;
}
export function ModalRenderer({ zindex }: ModalRendererProps) {
	const { component, props, hideModal } = useDefaultModalStore();
	const modalRef = useRef<HTMLDivElement>(null);
	// useEffect doit toujours etre appelé dans un component ,
	// il ne doit pas etre dans apres un if(c) return null;
	useEffect(() => {
		if (!component) return;
		function handleClickOutside(event: MouseEvent) {
			if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
				// check if it's a select dropdown or select content
				const target = event.target as HTMLElement;
				const isSelectDropdown = !!target.closest('[data-slot="select-content"]');
				const isSelectItem = !!target.closest('[data-slot="select-item"]');
				if (isSelectDropdown || isSelectItem) {
					return;
				}
				hideModal();
			}
		}
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, [component, hideModal]);

	if (!component) return null;

	// Clone the component and pass props
	const ComponentWithProps: React.FC<any> = () => {
		if (typeof component === "function") {
			return component({ ...props, onClose: hideModal });
		}
		return component;
	};

	if (props.isDrawer) {
		return (
			<div className={cn(`motion-opacity-in-0 motion-translate-y-in-100 motion-blur-in-md fixed inset-0 bg-black/75 z-[50] flex items-center justify-end`)}>
				<div ref={modalRef} className="bg-white p-6 max-w-md h-[100%] w-full">
					<ComponentWithProps />
				</div>
			</div>
		);
	}
	return (
		<div
			className={cn("motion-opacity-in-0 motion-translate-y-in-100 motion-blur-in-sm fixed inset-0 bg-black/75 flex items-center justify-center p-4 ")}
			style={{
				zIndex: zindex ?? 50,
			}}>
			<div ref={modalRef} className="bg-white rounded-lg p-6 max-w-md w-full">
				<ComponentWithProps />
			</div>
		</div>
	);
}
