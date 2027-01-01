package de.novaclient;

import net.fabricmc.api.ClientModInitializer;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Haupteinstiegspunkt von NovaClient.
 *
 * Hier werden alle Module (HUD, ToggleSprint, Fullbright, Zoom, Mod-Menü)
 * registriert, sobald der Client startet.
 */
public class NovaClient implements ClientModInitializer {
    public static final String MOD_ID = "novaclient";
    public static final Logger LOGGER = LoggerFactory.getLogger(MOD_ID);

    @Override
    public void onInitializeClient() {
        LOGGER.info("[NovaClient] wird gestartet ...");

        // TODO: Module registrieren
        // ModuleManager.register(new FpsHudModule());
        // ModuleManager.register(new KeystrokesModule());
        // ModuleManager.register(new CpsCounterModule());
        // ModuleManager.register(new ToggleSprintModule());
        // ModuleManager.register(new FullbrightModule());
        // ModuleManager.register(new ZoomModule());

        LOGGER.info("[NovaClient] bereit!");
    }
}
