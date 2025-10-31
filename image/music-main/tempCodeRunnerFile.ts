import javafx.application.Application;
import javafx.scene.Scene;
import javafx.scene.control.Button;
import javafx.scene.control.Slider;
import javafx.scene.layout.BorderPane;
import javafx.scene.layout.HBox;
import javafx.stage.Stage;
import javafx.scene.media.Media;
import javafx.scene.media.MediaPlayer;
import javafx.util.Duration;

import java.io.File;

public class MusicPlayer extends Application {
    private MediaPlayer mediaPlayer;
    private Slider progressBar;

    @Override
    public void start(Stage stage) {
        // Load song file
        String path = "songs/song.mp3"; // apne song ka path do
        Media media = new Media(new File(path).toURI().toString());
        mediaPlayer = new MediaPlayer(media);

        // Buttons
        Button playBtn = new Button("▶ Play");
        Button pauseBtn = new Button("⏸ Pause");
        Button stopBtn = new Button("⏹ Stop");

        // Progress bar
        progressBar = new Slider();
        progressBar.setMin(0);
        progressBar.setMax(100);

        // Event handling
        playBtn.setOnAction(e -> mediaPlayer.play());
        pauseBtn.setOnAction(e -> mediaPlayer.pause());
        stopBtn.setOnAction(e -> {
            mediaPlayer.stop();
            progressBar.setValue(0);
        });

        // Update progress bar
        mediaPlayer.currentTimeProperty().addListener((obs, oldTime, newTime) -> {
            if (progressBar != null && mediaPlayer.getTotalDuration().greaterThan(Duration.ZERO)) {
                double progress = newTime.toMillis() / mediaPlayer.getTotalDuration().toMillis() * 100;
                progressBar.setValue(progress);
            }
        });

        HBox controls = new HBox(10, playBtn, pauseBtn, stopBtn);
        BorderPane root = new BorderPane();
        root.setBottom(controls);
        root.setCenter(progressBar);

        Scene scene = new Scene(root, 400, 200);

        // Apply external CSS (tumhara diya hua css adapt kiya jaa sakta hai)
        scene.getStylesheets().add("style.css");

        stage.setTitle("JavaFX Music Player");
        stage.setScene(scene);
        stage.show();
    }

    public static void main(String[] args) {
        launch(args);
    }
}
