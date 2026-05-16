CREATE TABLE `borders` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`presetId` integer NOT NULL,
	`color` text DEFAULT '#000000' NOT NULL,
	`radius` integer DEFAULT 8 NOT NULL,
	`width` integer DEFAULT 1 NOT NULL,
	FOREIGN KEY (`presetId`) REFERENCES `effect_presets`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `effect_presets` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `shadows` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`presetId` integer NOT NULL,
	`name` text NOT NULL,
	`color` text NOT NULL,
	`alpha` integer DEFAULT 1 NOT NULL,
	`offsetX` integer DEFAULT 5 NOT NULL,
	`offsetY` integer DEFAULT 5 NOT NULL,
	`blur` integer DEFAULT 10 NOT NULL,
	FOREIGN KEY (`presetId`) REFERENCES `effect_presets`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `solid_backgrounds` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`presetId` integer NOT NULL,
	`color` text NOT NULL,
	`alpha` integer DEFAULT 1 NOT NULL,
	FOREIGN KEY (`presetId`) REFERENCES `effect_presets`(`id`) ON UPDATE no action ON DELETE no action
);
