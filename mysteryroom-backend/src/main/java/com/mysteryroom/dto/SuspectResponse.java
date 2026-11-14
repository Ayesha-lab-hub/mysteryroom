package com.mysteryroom.dto;

public class SuspectResponse {
    private Long id;
    private String name;
    private String occupation;
    private String relationshipToVictim;
    private String statement;
    private String alibi;

    public SuspectResponse() {
    }

    public SuspectResponse(Long id, String name, String occupation, String relationshipToVictim, String statement, String alibi) {
        this.id = id;
        this.name = name;
        this.occupation = occupation;
        this.relationshipToVictim = relationshipToVictim;
        this.statement = statement;
        this.alibi = alibi;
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

    public String getOccupation() {
        return occupation;
    }

    public void setOccupation(String occupation) {
        this.occupation = occupation;
    }

    public String getRelationshipToVictim() {
        return relationshipToVictim;
    }

    public void setRelationshipToVictim(String relationshipToVictim) {
        this.relationshipToVictim = relationshipToVictim;
    }

    public String getStatement() {
        return statement;
    }

    public void setStatement(String statement) {
        this.statement = statement;
    }

    public String getAlibi() {
        return alibi;
    }

    public void setAlibi(String alibi) {
        this.alibi = alibi;
    }
}
