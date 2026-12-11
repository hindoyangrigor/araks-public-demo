const ARAKS_DEMO_FIXTURES = {
  "BINANCE": {
    "SPOT": {
      "symbols": 8,
      "unavailable": 1,
      "rows": [
        {
          "symbol": "BSNOVAUSDT",
          "kind": "walls",
          "category": "bid",
          "priority": 92,
          "volume": 1710000,
          "wall": 240000
        },
        {
          "symbol": "BSORBITUSDT",
          "kind": "walls",
          "category": "ask",
          "priority": 78,
          "volume": 4250000,
          "wall": 161000
        },
        {
          "symbol": "BSPULSEUSDT",
          "kind": "pressure",
          "category": "buy",
          "priority": 95,
          "volume": 2950000,
          "pressure": 81
        },
        {
          "symbol": "BSDRIFTUSDT",
          "kind": "pressure",
          "category": "sell",
          "priority": 88,
          "volume": 3350000,
          "pressure": -73
        },
        {
          "symbol": "BSPULSEUSDT",
          "kind": "response",
          "category": "flat",
          "priority": 97,
          "volume": 2950000,
          "pressure": 81,
          "move": 2
        },
        {
          "symbol": "BSARCUSDT",
          "kind": "response",
          "category": "adverse",
          "priority": 90,
          "volume": 1810000,
          "pressure": 70,
          "move": -18
        },
        {
          "symbol": "BSDRIFTUSDT",
          "kind": "response",
          "category": "aligned",
          "priority": 85,
          "volume": 3350000,
          "pressure": -73,
          "move": -42
        }
      ],
      "limit": ""
    },
    "FUTURES": {
      "symbols": 8,
      "unavailable": 1,
      "rows": [
        {
          "symbol": "BFNOVAUSDT",
          "kind": "walls",
          "category": "bid",
          "priority": 92,
          "volume": 1710000,
          "wall": 240000
        },
        {
          "symbol": "BFORBITUSDT",
          "kind": "walls",
          "category": "ask",
          "priority": 78,
          "volume": 4250000,
          "wall": 161000
        },
        {
          "symbol": "BFVEGAUSDT",
          "kind": "role",
          "category": "confirmed",
          "priority": 98,
          "volume": 5210000,
          "track": "REV-6 BDE",
          "signal": 3
        },
        {
          "symbol": "BFALTOUSDT",
          "kind": "role",
          "category": "watching",
          "priority": 81,
          "volume": 3280000,
          "track": "Gate-4 → Gate-5A",
          "signal": 2
        }
      ],
      "limit": ""
    }
  },
  "BYBIT": {
    "SPOT": {
      "symbols": 8,
      "unavailable": 1,
      "rows": [
        {
          "symbol": "YSNOVAUSDT",
          "kind": "walls",
          "category": "bid",
          "priority": 92,
          "volume": 1710000,
          "wall": 240000
        },
        {
          "symbol": "YSORBITUSDT",
          "kind": "walls",
          "category": "ask",
          "priority": 78,
          "volume": 4250000,
          "wall": 161000
        }
      ],
      "limit": "Այս բորսայի պատմական ճնշման ու արձագանքի տվյալները CP068-ում անհասանելի են։"
    },
    "FUTURES": {
      "symbols": 8,
      "unavailable": 1,
      "rows": [
        {
          "symbol": "YFNOVAUSDT",
          "kind": "walls",
          "category": "bid",
          "priority": 92,
          "volume": 1710000,
          "wall": 240000
        },
        {
          "symbol": "YFORBITUSDT",
          "kind": "walls",
          "category": "ask",
          "priority": 78,
          "volume": 4250000,
          "wall": 161000
        }
      ],
      "limit": ""
    }
  },
  "MEXC": {
    "SPOT": {
      "symbols": 8,
      "unavailable": 1,
      "rows": [
        {
          "symbol": "MSNOVAUSDT",
          "kind": "walls",
          "category": "bid",
          "priority": 92,
          "volume": 1710000,
          "wall": 240000
        },
        {
          "symbol": "MSORBITUSDT",
          "kind": "walls",
          "category": "ask",
          "priority": 78,
          "volume": 4250000,
          "wall": 161000
        }
      ],
      "limit": "Այս բորսայի պատմական ճնշման ու արձագանքի տվյալները CP068-ում անհասանելի են։"
    },
    "FUTURES": {
      "symbols": 8,
      "unavailable": 8,
      "rows": [],
      "limit": "MEXC Futures-ի օրինակում պատերի տվյալներն անհասանելի են։"
    }
  }
};
