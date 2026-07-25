import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpExchange;

import java.io.*;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;

/**
 * Minimal Java static file server for the CB1011 website.
 * Serves the Vite production build from the dist/ directory.
 *
 * Build the Vite site first: npm run build
 * Compile and run the server: javac Server.java && java Server
 */
public class Server {
    private static final int PORT = Integer.parseInt(System.getenv().getOrDefault("PORT", "8081"));
    private static final String DIST_DIR = "dist";

    public static void main(String[] args) throws IOException {
        HttpServer server = HttpServer.create(new InetSocketAddress(PORT), 0);
        server.createContext("/", new StaticHandler());
        server.setExecutor(null);
        server.start();
        System.out.println("CB1011 website server running on http://localhost:" + PORT);
    }

    static class StaticHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            String path = exchange.getRequestURI().getPath();
            if (path.equals("/")) {
                path = "/index.html";
            }

            // API endpoints
            if (path.equals("/api/health")) {
                sendJson(exchange, 200, "{\"status\":\"ok\"}");
                return;
            }
            if (path.equals("/api/drone")) {
                String json = "{" +
                    "\"name\":\"CB1011\"," +
                    "\"purpose\":\"Intelligent ranch drone monitoring\"," +
                    "\"sensors\":[" +
                        "\"BMP180\",\"MPU6050\",\"HX711\",\"HC-SR04\",\"TF-Luna\",\"MLX90640\",\"SPS30\"" +
                    "]," +
                    "\"telemetry_url\":\"https://uenfpysixkmkmcrzjdqb.supabase.co\"," +
                    "\"backend_port\":5003" +
                "}";
                sendJson(exchange, 200, json);
                return;
            }

            File file = new File(DIST_DIR, path);
            if (!file.exists() || file.isDirectory()) {
                // Fallback to index.html for client-side routing
                file = new File(DIST_DIR, "/index.html");
            }

            if (!file.exists()) {
                String body = "404 Not Found";
                exchange.sendResponseHeaders(404, body.length());
                try (OutputStream os = exchange.getResponseBody()) {
                    os.write(body.getBytes(StandardCharsets.UTF_8));
                }
                return;
            }

            String contentType = getContentType(file.getName());
            exchange.getResponseHeaders().set("Content-Type", contentType);
            byte[] bytes = Files.readAllBytes(file.toPath());
            exchange.sendResponseHeaders(200, bytes.length);
            try (OutputStream os = exchange.getResponseBody()) {
                os.write(bytes);
            }
        }

        private void sendJson(HttpExchange exchange, int status, String json) throws IOException {
            byte[] bytes = json.getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().set("Content-Type", "application/json");
            exchange.sendResponseHeaders(status, bytes.length);
            try (OutputStream os = exchange.getResponseBody()) {
                os.write(bytes);
            }
        }

        private String getContentType(String fileName) {
            if (fileName.endsWith(".html")) return "text/html";
            if (fileName.endsWith(".css")) return "text/css";
            if (fileName.endsWith(".js")) return "application/javascript";
            if (fileName.endsWith(".svg")) return "image/svg+xml";
            if (fileName.endsWith(".png")) return "image/png";
            if (fileName.endsWith(".jpg") || fileName.endsWith(".jpeg")) return "image/jpeg";
            if (fileName.endsWith(".json")) return "application/json";
            return "application/octet-stream";
        }
    }
}
