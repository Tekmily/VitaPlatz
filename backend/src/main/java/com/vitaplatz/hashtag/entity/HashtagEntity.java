package com.vitaplatz.hashtag.entity;

import com.vitaplatz.common.entity.BaseEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "hashtags")
public class HashtagEntity extends BaseEntity {

    @Column(unique = true, nullable = false)
    private String name;

    private Long usageCount = 0L;
}
