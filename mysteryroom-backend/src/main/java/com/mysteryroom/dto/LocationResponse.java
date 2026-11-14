package com.mysteryroom.dto;

public class LocationResponse {
    private Long id;
    private String name;
    private String description;
    private boolean visited;

    public LocationResponse() {
    }

    public LocationResponse(Long id, String name, String description, boolean visited) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.visited = visited;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public boolean isVisited() {
        return visited;
    }

    public void setVisited(boolean visited) {
        this.visited = visited;
    }
}
